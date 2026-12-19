import express from "express";

import {
    getWishlist,
    addToWishlist,
    removeFromWishlist
} from "../controllers/wishlistController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get wishlist
router.get("/", authMiddleware, getWishlist);

// Add book
router.post("/", authMiddleware, addToWishlist);

// Remove book
router.delete("/:bookId", authMiddleware, removeFromWishlist);

export default router;