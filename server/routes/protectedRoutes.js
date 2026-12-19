
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/test", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Protected API accessed successfully!",
        user: req.user
    });
});

export default router;
