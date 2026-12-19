
import { createContext, useContext, useState, useEffect } from "react";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
    const [wishlist, setWishlist] = useState([]);

    useEffect(() => {
        const fetchWishlist = async () => {
            const token = localStorage.getItem("bookeaseToken");

            if (!token) return;

            try {
                const response = await fetch("http://localhost:5000/api/wishlist", {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (response.ok) {
                    setWishlist(data.wishlist || []);
                }
            } catch (error) {
                console.error("Wishlist error:", error);
            }
        };

        fetchWishlist();
    }, []);

    const toggleWishlist = async (book) => {
        const token = localStorage.getItem("bookeaseToken");

        if (!token) {
            alert("Please login first!");
            return;
        }

        const bookId = String(book.id);

        const exists = wishlist.some(
            (item) => String(item.id) === bookId
        );

        try {
            const response = await fetch(
                exists
                    ? `http://localhost:5000/api/wishlist/${encodeURIComponent(bookId)}`
                    : "http://localhost:5000/api/wishlist",
                {
                    method: exists ? "DELETE" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    ...(!exists && {
                        body: JSON.stringify({
                            ...book,
                            id: bookId,
                        }),
                    }),
                }
            );

            const data = await response.json();

            if (response.ok) {
                setWishlist(data.wishlist || []);
            } else {
                console.error(data.message);
            }
        } catch (error) {
            console.error("Wishlist update error:", error);
        }
    };

    const isWishlisted = (id) =>
        wishlist.some(
            (item) => String(item.id) === String(id)
        );

    return (
        <WishlistContext.Provider
            value={{ wishlist, toggleWishlist, isWishlisted }}
        >
            {children}
        </WishlistContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => useContext(WishlistContext);
