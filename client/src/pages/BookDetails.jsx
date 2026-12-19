
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { trendingBooks, newArrivals } from "../data/books";
import { getGoogleBookById } from "../services/googleBooks";
import { useWishlist } from "../context/WishlistContext";

import "../styles/BookDetails.css";

function BookDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const { toggleWishlist, isWishlisted } = useWishlist();

    const allBooks = [...trendingBooks, ...newArrivals];

    // First check manually added books
    const localBook = allBooks.find(
        (item) => String(item.id) === String(id)
    );

    const [book, setBook] = useState(localBook || null);
    const [loading, setLoading] = useState(id.startsWith("google-"));
    const [error, setError] = useState("");

    // Fetch Google Books details when needed
    useEffect(() => {
        if (localBook) {
            setBook(localBook);
            setLoading(false);
            setError("");
            return;
        }

        if (!id.startsWith("google-")) {
            setBook(null);
            setLoading(false);
            setError("Book not found.");
            return;
        }

        let ignore = false;

        const fetchBook = async () => {
            try {
                setLoading(true);
                setError("");

                const result = await getGoogleBookById(id);

                if (!ignore) {
                    setBook(result);
                }

            } catch (error) {
                if (!ignore) {
                    setError(error.message);
                }

            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        };

        fetchBook();

        return () => {
            ignore = true;
        };

    }, [id]);

    if (loading) {
        return (
            <main className="book-details-page">
                <p>Loading book details...</p>
            </main>
        );
    }

    if (error || !book) {
        return (
            <main className="book-details-page">
                <button
                    className="back-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>

                <h2>{error || "Book not found."}</h2>
            </main>
        );
    }

    const saved = isWishlisted(book.id);

    return (
        <main className="book-details-page">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="details-container">

                <div className="left-panel">

                    {book.image ? (
                        <img
                            src={book.image}
                            alt={book.title}
                            className="details-image"
                        />
                    ) : (
                        <div className="details-image">
                            Cover unavailable
                        </div>
                    )}

                    <button
                        className="wishlist-btn"
                        onClick={() => toggleWishlist(book)}
                    >
                        {saved
                            ? "❤️ Saved to Wishlist"
                            : "🤍 Save to Wishlist"}
                    </button>

                </div>

                <div className="right-panel">

                    <h1 className="book-title">
                        {book.title}
                    </h1>

                    <p className="book-author">
                        {book.author}
                    </p>

                    <p className="info">
                        <strong>⭐ Rating :</strong>{" "}
                        {book.rating != null
                            ? book.rating
                            : "Not rated yet"}
                    </p>

                    <p className="info">
                        <strong>📚 Genre :</strong>{" "}
                        {book.genre || "Not available"}
                    </p>

                    <p className="info">
                        <strong>📅 Published :</strong>{" "}
                        {book.year || "Not available"}
                    </p>

                    <p className="info">
                        <strong>📖 Pages :</strong>{" "}
                        {book.pages || "Not available"}
                    </p>

                    <h2 className="summary-title">
                        Summary
                    </h2>

                    <p className="summary">
                        {book.summary || "No description available."}
                    </p>

                </div>

            </div>

        </main>
    );
}

export default BookDetails;
