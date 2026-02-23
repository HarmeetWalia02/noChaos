import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";

import {
    acceptFollow,
    acceptMatch,
    declineFollow,
    followUser,
    getRelationshipStatus,
    requestMatch
} from "../controllers/relationship.controller.js";

const router = express.Router();

router.post("/follow", authMiddleware, followUser);
router.post("/match-request", authMiddleware, requestMatch);
router.post("/match-accept", authMiddleware, acceptMatch);
router.get("/status/:targetUserId", authMiddleware, getRelationshipStatus);
router.post("/follow/accept", authMiddleware, acceptFollow);
router.post("/follow/decline", authMiddleware, declineFollow);

export default router;
