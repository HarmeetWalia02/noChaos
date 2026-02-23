import express from "express";
import {
    getMyPrompts,
    getPromptsByUserId,
    savePrompt,
} from "../controllers/profile.prompts.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * /profile/prompts
 */
router.post("/", authMiddleware, savePrompt);
router.get("/", authMiddleware, getMyPrompts);

// 🔹 PUBLIC (AUTHED) VIEW — PROFILE / PREVIEW
router.get("/user/:userId", authMiddleware, getPromptsByUserId);

export default router;
