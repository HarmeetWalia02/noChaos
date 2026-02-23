import pool from "../config/db.js";
import {
    acceptMatchModel,
    followUserModel,
    getRelationshipStatusModel,
    requestMatchModel
} from "../models/relationship.model.js";
import { createActivity } from "../services/activity.service.js";


/* ================= FOLLOW ================= */
export const followUser = async (req, res) => {
  const userId = req.user.id;
  const { targetUserId } = req.body;

  const [existing] = await pool.query(
    `
    SELECT status FROM relationships
    WHERE user_id = ? AND target_user_id = ?
    `,
    [userId, targetUserId]
  );

  if (existing.length > 0) {
    return res.json({
      message: "Follow request already exists"
    });
  }

  await followUserModel(userId, targetUserId);

  await createActivity({
    actorId: userId,
    targetId: targetUserId,
    type: "follow_request",
  });

  await createActivity({
    actorId: userId,
    targetId: userId,
    type: "follow_sent",
  });

  return res.json({ message: "Follow request sent" });
};


/* ================= MATCH REQUEST ================= */
export const requestMatch = async (req, res) => {
  const userId = req.user.id;
  const { targetUserId } = req.body;

  await requestMatchModel(userId, targetUserId);

  await createActivity({
    actorId: userId,
    targetId: targetUserId,
    type: "MATCH_REQUEST_SENT",
  });

  await createActivity({
    actorId: userId,
    targetId: targetUserId,
    type: "MATCH_REQUEST_RECEIVED",
  });

  return res.json({ message: "Match request sent" });
};


/* ================= MATCH ACCEPT ================= */
export const acceptMatch = async (req, res) => {
  const userId = req.user.id;
  const { requesterId } = req.body;

  await acceptMatchModel(userId, requesterId);

  await createActivity({
    actorId: userId,
    targetId: requesterId,
    type: "MATCH_ACCEPTED",
  });

  await createActivity({
    actorId: requesterId,
    targetId: userId, // ✅ FIXED
    type: "MATCH_ACCEPTED",
  });

  return res.json({ message: "Match accepted" });
};


/* ================= STATUS ================= */
export const getRelationshipStatus = async (req, res) => {
  const userId = req.user.id;
  const { targetUserId } = req.params;

  const status = await getRelationshipStatusModel(userId, targetUserId);

  return res.json({ status });
};


/* ================= ACCEPT FOLLOW ================= */
export const acceptFollow = async (req, res) => {
  try {
    const userId = req.user.id; // receiver
    const { requesterId } = req.body;

    // Update relationship to follow
    await pool.query(
      `
      UPDATE relationships
      SET status = 'follow'
      WHERE user_id = ? AND target_user_id = ?
      `,
      [requesterId, userId]
    );

    // 🔥 Create activity for receiver
    await createActivity({
      actorId: userId,
      targetId: userId,
      type: "follow_accepted_by_you",
    });

    // 🔥 Create activity for sender
    await createActivity({
      actorId: userId,
      targetId: requesterId,
      type: "follow_accepted",
    });

    return res.json({ message: "Follow accepted" });

  } catch (err) {
    console.error("Accept follow error:", err);
    return res.status(500).json({ message: "Failed to accept follow" });
  }
};
/* ================= DECLINE FOLLOW ================= */
export const declineFollow = async (req, res) => {
  try {
    const userId = req.user.id; // receiver
    const { requesterId } = req.body;

    // Remove relationship
    await pool.query(
      `
      DELETE FROM relationships
      WHERE user_id = ? AND target_user_id = ?
      `,
      [requesterId, userId]
    );

    return res.json({ message: "Follow declined" });

  } catch (err) {
    console.error("Decline follow error:", err);
    return res.status(500).json({ message: "Failed to decline follow" });
  }
};
