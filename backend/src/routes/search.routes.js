import express from "express";
import { searchUsers } from "../controllers/search.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";


const router = express.Router();

router.get("/", authMiddleware, searchUsers);

export default router;