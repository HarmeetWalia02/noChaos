import express from "express";
import { getMyActivities } from "../controllers/activity.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// Get logged-in user's activity feed
router.get("/", authMiddleware, getMyActivities);

export default router;
