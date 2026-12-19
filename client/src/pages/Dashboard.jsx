
import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/Dashboard.css";
import logo from "../assets/logo.png";
import BookCard from "../components/BookCard";
import { trendingBooks, newArrivals } from "../data/books";
import { searchGoogleBooks } from "../services/googleBooks";

// Normalize book titles for duplicate checking
const normalizeTitle = (title = "") => {
    return title
        .toLowerCase()
        .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
        .replace(
            /\b(illustrated|annotated|unabridged|abridged|special edition|deluxe edition|revised edition|collector's edition)\b/g,
            " "
        )
        .replace(/[^a-z0-9]/g, "");
};

// Normalize author names
const normalizeAuthor = (author = "") => {
    const words = author
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 0) return "unknown";

    // First and last name help match name variations
    return words.length > 1
        ? `${words[0]}-${words[words.length - 1]}`
        : words[0];
};

// Generate a unique key for each book
const getBookKey = (book) => {
    const title = normalizeTitle(book.title);
    const author = normalizeAuthor(book.author);

    return `${title}-${author}`;
};

function Dashboard() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("bookeaseToken");
        localStorage.removeItem("bookeaseUser");
        navigate("/login", { replace: true });
    };

    const [selectedGenre, setSelectedGenre] = useState("All Books");
    const [showGenres, setShowGenres] = useState(false);
    const [search, setSearch] = useState("");

    const [apiBooks, setApiBooks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [apiError, setApiError] = useState("");

    const dropdownRef = useRef(null);

    // Close genre dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setShowGenres(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    const genres = [
        "All Books",
        "Fiction",
        "Mystery",
        "Romance",
        "Fantasy",
        "Self Help",
        "Thriller",
        "Biography",
        "Science Fiction",
        "Horror",
    ];

    const allBooks = [...trendingBooks, ...newArrivals];

    // Filter books according to selected genre
    const filteredBooks =
        selectedGenre === "All Books"
            ? allBooks
            : allBooks.filter(
                (book) => book.genre === selectedGenre
            );

    const searchTerm = search.trim().toLowerCase();

    // Search manually added books
    const searchedBooks = filteredBooks.filter((book) =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );

    const isSearching = searchTerm.length > 0;

    // GOOGLE BOOKS API SEARCH
    useEffect(() => {
        if (searchTerm.length < 2) {
            setApiBooks([]);
            setLoading(false);
            setApiError("");
            return;
        }

        let ignore = false;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setApiError("");

                const result = await searchGoogleBooks(search.trim());

                if (!ignore) {
                    setApiBooks(result.books || []);
                }

            } catch (error) {
                if (!ignore) {
                    setApiBooks([]);
                    setApiError(error.message);
                    console.error("Google Books API error:", error);
                }

            } finally {
                if (!ignore) {
                    setLoading(false);
                }
            }
        }, 500);

        return () => {
            ignore = true;
            clearTimeout(timer);
        };

    }, [searchTerm]);

    // COMBINE LOCAL AND GOOGLE BOOKS
    const combinedSearchBooks = [
        ...searchedBooks,
        ...apiBooks,
    ];

    // Remove duplicate books using normalized title and author
    // Local books get priority over API books
    const uniqueSearchBooks = [];
    const seenBookKeys = new Set();

    combinedSearchBooks.forEach((book) => {
        const key = getBookKey(book);

        if (key && !seenBookKeys.has(key)) {
            seenBookKeys.add(key);
            uniqueSearchBooks.push(book);
        }
    });

    return (
        <main className="dashboard-page">

            {/* NAVBAR */}

            <nav className="navbar">

                <div className="logo-section">
                    <img
                        src={logo}
                        alt="BookEase Logo"
                        className="logo"
                    />

                    <h2>BookEase</h2>
                </div>

                <div className="nav-right">

                    <div
                        className="genre-dropdown"
                        ref={dropdownRef}
                    >

                        <button
                            className="genre-btn"
                            onClick={() => setShowGenres(!showGenres)}
                        >
                            {selectedGenre} ▼
                        </button>

                        {showGenres && (
                            <div className="dropdown-menu">

                                {genres.map((genre) => (
                                    <div
                                        key={genre}
                                        className="dropdown-item"
                                        onClick={() => {
                                            setSelectedGenre(genre);
                                            setShowGenres(false);
                                        }}
                                    >
                                        {genre}
                                    </div>
                                ))}

                            </div>
                        )}

                    </div>

                    <button
                        className="wishlist-btn-nav"
                        onClick={() => navigate("/wishlist")}
                    >
                        🤍 Wishlist
                    </button>

                    <button
                        className="profile-btn"
                        onClick={() => navigate("/profile")}
                    >
                        👤
                    </button>

                    <button
                        className="logout-btn"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* SEARCH */}

            <section className="search-section">

                <input
                    type="text"
                    placeholder="Search books, authors..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </section>

            {/* SEARCH RESULTS */}

            {isSearching ? (

                <section className="books-section">

                    <div className="section-header">

                        <h2>Search Results</h2>

                        <span className="book-count">
                            {uniqueSearchBooks.length} Books
                        </span>

                    </div>

                    {loading && (
                        <p>Discovering more books...</p>
                    )}

                    {apiError && (
                        <p>
                            Online book search is temporarily unavailable.
                            Showing your saved books instead.
                        </p>
                    )}

                    {uniqueSearchBooks.length > 0 ? (

                        <div className="books-row">

                            {uniqueSearchBooks.map((book) => (
                                <BookCard
                                    key={book.id}
                                    book={book}
                                />
                            ))}

                        </div>

                    ) : !loading ? (

                        <div className="no-books-found">

                            <h2>No Books Found</h2>

                            <p>
                                Try searching with another book title
                                or author.
                            </p>

                        </div>

                    ) : null}

                </section>

            ) : selectedGenre === "All Books" ? (

                <>

                    {/* TRENDING BOOKS */}

                    <section className="books-section">

                        <div className="section-header">

                            <h2>Trending Books</h2>

                            <button
                                className="view-all-btn"
                                onClick={() => navigate("/books")}
                            >
                                View All →
                            </button>

                        </div>

                        <div className="books-row">

                            {trendingBooks.map((book) => (
                                <BookCard
                                    key={book.id}
                                    book={book}
                                />
                            ))}

                        </div>

                    </section>

                    {/* NEW ARRIVALS */}

                    <section className="books-section">

                        <div className="section-header">

                            <h2>New Arrivals</h2>

                            <button
                                className="view-all-btn"
                                onClick={() => navigate("/books")}
                            >
                                View All →
                            </button>

                        </div>

                        <div className="books-row">

                            {newArrivals.map((book) => (
                                <BookCard
                                    key={book.id}
                                    book={book}
                                />
                            ))}

                        </div>

                    </section>

                </>

            ) : (

                <section className="books-section">

                    <div className="section-header">

                        <h2>{selectedGenre} Books</h2>

                        <span className="book-count">
                            {filteredBooks.length} Books
                        </span>

                    </div>

                    <div className="books-row">

                        {filteredBooks.map((book) => (
                            <BookCard
                                key={book.id}
                                book={book}
                            />
                        ))}

                    </div>

                </section>

            )}

        </main>
    );
}

export default Dashboard;
