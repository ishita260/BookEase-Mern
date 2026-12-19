
import { useState } from "react";
import { FaHeart, FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import "../styles/BookCard.css";

function BookCard({ book }) {

    const navigate = useNavigate();

    const [imageError, setImageError] = useState(false);

    const {
        toggleWishlist,
        isWishlisted,
    } = useWishlist();

    return (

        <div
            className="book-card"
            onClick={() => navigate(`/book/${book.id}`)}
        >

            <button
                className={`favorite-btn ${
                    isWishlisted(book.id) ? "active" : ""
                }`}
                onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(book);
                }}
            >
                <FaHeart />
            </button>

            {book.image && !imageError ? (

                <img
                    src={book.image}
                    alt={book.title}
                    className="book-image"
                    onError={() => setImageError(true)}
                />

            ) : (

                <div className="book-image book-image-placeholder">
                    <span>📚</span>
                    <p>Cover Unavailable</p>
                </div>

            )}

            <div className="book-info">

                <h3>{book.title}</h3>

                <p>{book.author}</p>

                <div className="rating">

                    {book.rating != null ? (
                        <>
                            <FaStar className="star" />
                            <span>{book.rating}</span>
                        </>
                    ) : (
                        <span>Not rated yet</span>
                    )}

                </div>

            </div>

        </div>

    );
}

export default BookCard;
