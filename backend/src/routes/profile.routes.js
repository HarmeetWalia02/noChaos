import express from "express";
import {
    getProfile,
    getProfileById,
    saveProfile,
} from "../controllers/profile.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import profilePromptRoutes from "./profile.prompts.routes.js";

const router = express.Router();

/**
 * IMPORTANT: order matters
 */

// PROFILE
router.post("/", authMiddleware, saveProfile);
router.get("/", authMiddleware, getProfile);

// PROMPTS (mounted separately)
router.use("/prompts", profilePromptRoutes);

// OTHER USER PROFILE
router.get("/:userId", authMiddleware, getProfileById);

export default router;
