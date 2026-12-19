
import express from "express";

import {
    signup,
    login,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
} from "../controllers/authController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Signup
router.post("/signup", signup);

// Login
router.post("/login", login);

// Get Profile
router.get("/profile", authMiddleware, getProfile);

// Update Profile
router.put("/profile", authMiddleware, updateProfile);

// Change Password
router.put("/change-password", authMiddleware, changePassword);

// Forgot Password
router.post("/forgot-password", forgotPassword);

export default router;
