
import User from "../models/User.js";

// GET USER WISHLIST
export const getWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            wishlist: user.wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// ADD BOOK TO WISHLIST
export const addToWishlist = async (req, res) => {
    try {
        const {
            id,
            title,
            author,
            image,
            rating,
            genre,
            year,
            pages,
            summary,
            source
        } = req.body;

        if (!id || !title) {
            return res.status(400).json({
                message: "Book ID and title are required"
            });
        }

        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const exists = user.wishlist.some(
            (book) => book.id === String(id)
        );

        if (exists) {
            return res.status(400).json({
                message: "Book already exists in wishlist"
            });
        }

        user.wishlist.push({
            id: String(id),
            title,
            author: author || "",
            image: image || "",
            rating: Number(rating) || 0,
            genre: genre || "General",
            year: year ? String(year) : "",
            pages: Number(pages) || 0,
            summary: summary || "",
            source: source || "local"
        });

        await user.save();

        res.status(200).json({
            message: "Book added to wishlist",
            wishlist: user.wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// REMOVE BOOK FROM WISHLIST
export const removeFromWishlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        user.wishlist = user.wishlist.filter(
            (book) => book.id !== String(req.params.bookId)
        );

        await user.save();

        res.status(200).json({
            message: "Book removed from wishlist",
            wishlist: user.wishlist
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
