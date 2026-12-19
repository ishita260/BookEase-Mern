import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import BookCard from "../components/BookCard";
import "../styles/Wishlist.css";

function Wishlist() {

    const navigate = useNavigate();

    const { wishlist } = useWishlist();

    return (

        <main className="wishlist-page">

            <button
                className="back-btn"
                onClick={() => navigate(-1)}
            >
                ← Back
            </button>

            <h1>My Wishlist ❤️</h1>

            <p className="wishlist-subtitle">
                Your saved books in one place.
            </p>

            {wishlist.length === 0 ? (

                <div className="empty-wishlist">

                    <h2>❤️</h2>

                    <h3>Your Wishlist is Empty</h3>

                    <p>
                        Start exploring books and save your favourites.
                    </p>

                    <button
                        className="browse-btn"
                        onClick={() => navigate("/books")}
                    >
                        Browse Books
                    </button>

                </div>

            ) : (

                <div className="wishlist-grid">

                    {wishlist.map((book) => (

                        <BookCard
                            key={book.id}
                            book={book}
                        />

                    ))}

                </div>

            )}

        </main>

    );

}

export default Wishlist;