
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { trendingBooks, newArrivals } from "../data/books";
import BookCard from "../components/BookCard";
import { useWishlist } from "../context/WishlistContext";
import { searchGoogleBooks } from "../services/googleBooks";

import "../styles/ViewAllBooks.css";

// Normalize text for duplicate checking
const normalizeText = (text = "") => {
    return text
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
};

// Create unique book key
const getBookKey = (book) => {
    return `${normalizeText(book.title)}-${normalizeText(book.author)}`;
};

function ViewAllBooks() {
    const navigate = useNavigate();

    const { toggleWishlist, isWishlisted } = useWishlist();

    const allBooks = [...trendingBooks, ...newArrivals];

    const [search, setSearch] = useState("");
    const [apiBooks, setApiBooks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState("");

    const [totalItems, setTotalItems] = useState(0);
    const [nextStartIndex, setNextStartIndex] = useState(20);

    // Filter manually added books
    const filteredBooks = allBooks.filter((book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    );

    // Fetch books from Google Books API
    useEffect(() => {
        let ignore = false;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");
                setApiBooks([]);
                setNextStartIndex(20);

                const query = search.trim() || "subject:fiction";

                const result = await searchGoogleBooks(query, 0);

                if (!ignore) {
                    setApiBooks(result.books);
                    setTotalItems(result.totalItems);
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
        }, 400);

        return () => {
            ignore = true;
            clearTimeout(timer);
        };

    }, [search]);

    // Remove duplicate local books
    const uniqueLocalBooks = [];
    const localKeys = new Set();

    filteredBooks.forEach((book) => {
        const key = getBookKey(book);

        if (!localKeys.has(key)) {
            localKeys.add(key);
            uniqueLocalBooks.push(book);
        }
    });

    // Remove duplicates from Google Books API
    const uniqueApiBooks = [];
    const apiKeys = new Set();

    apiBooks.forEach((book) => {
        const key = getBookKey(book);

        if (
            !localKeys.has(key) &&
            !apiKeys.has(key)
        ) {
            apiKeys.add(key);
            uniqueApiBooks.push(book);
        }
    });

    // Final displayed books
    const displayedBooks = [
        ...uniqueLocalBooks,
        ...uniqueApiBooks
    ];

    // Load more API books
    const loadMoreBooks = async () => {
        if (loadingMore) return;

        try {
            setLoadingMore(true);
            setError("");

            const query = search.trim() || "subject:fiction";

            const result = await searchGoogleBooks(
                query,
                nextStartIndex
            );

            setApiBooks((previousBooks) => {
                const existingKeys = new Set(
                    previousBooks.map(getBookKey)
                );

                const newBooks = result.books.filter(
                    (book) => !existingKeys.has(getBookKey(book))
                );

                return [...previousBooks, ...newBooks];
            });

            setNextStartIndex((previous) => previous + 20);
            setTotalItems(result.totalItems);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoadingMore(false);
        }
    };

    return (
        <main className="view-books-page">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <div className="page-header">

                <h1>All Books</h1>

                <p>
                    Discover your next favorite book.
                </p>

                <span>
                    {displayedBooks.length} Books Available
                </span>

            </div>

            <div className="search-container">

                <input
                    type="text"
                    placeholder="Search books or authors..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {displayedBooks.length > 0 && (

                <div className="books-grid">

                    {displayedBooks.map((book) => (

                        <div
                            key={book.id}
                            className="book-wrapper"
                        >

                            <BookCard book={book} />

                            <button
                                className="wishlist-btn"
                                onClick={() => toggleWishlist(book)}
                            >
                                {isWishlisted(book.id)
                                    ? "❤️ Added to Wishlist"
                                    : "🤍 Add to Wishlist"}
                            </button>

                        </div>

                    ))}

                </div>

            )}

            {loading && (
                <p className="api-status">
                    Discovering books...
                </p>
            )}

            {error && (
                <p className="api-error">
                    {error}
                </p>
            )}

            {!loading && displayedBooks.length === 0 && (

                <div className="no-books-found">

                    <h2>No Books Found</h2>

                    <p>
                        Try searching with another book title or author.
                    </p>

                </div>

            )}

            {!loading &&
                !error &&
                apiBooks.length > 0 &&
                nextStartIndex < totalItems && (

                    <div className="load-more-container">

                        <button
                            className="load-more-btn"
                            onClick={loadMoreBooks}
                            disabled={loadingMore}
                        >
                            {loadingMore
                                ? "Loading..."
                                : "Load More Books"}
                        </button>

                    </div>
                )}

        </main>
    );
}

export default ViewAllBooks;
