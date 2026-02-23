import pool from "../config/db.js";

/* ================= FOLLOW ================= */
export const followUserModel = async (userId, targetUserId) => {
  await pool.query(
    `
    INSERT INTO relationships (user_id, target_user_id, status)
    VALUES (?, ?, 'follow_request')
    ON DUPLICATE KEY UPDATE status = 'follow_request'
    `,
    [userId, targetUserId]
  );
};
/* ================= MATCH REQUEST ================= */
export const requestMatchModel = async (userId, targetUserId) => {
  await pool.query(
    `
    INSERT INTO relationships (user_id, target_user_id, status)
    VALUES (?, ?, 'match_request')
    ON DUPLICATE KEY UPDATE status = 'match_request'
    `,
    [userId, targetUserId]
  );
};

/* ================= MATCH ACCEPT ================= */
export const acceptMatchModel = async (userId, requesterId) => {
  await pool.query(
    `
    UPDATE relationships
    SET status = 'match'
    WHERE user_id = ? AND target_user_id = ?
    `,
    [requesterId, userId]
  );

  await pool.query(
    `
    INSERT IGNORE INTO relationships (user_id, target_user_id, status)
    VALUES (?, ?, 'match')
    `,
    [userId, requesterId]
  );
};

/* ================= STATUS ================= */
export const getRelationshipStatusModel = async (userId, targetUserId) => {
  const [[row]] = await pool.query(
    `
    SELECT status
    FROM relationships
    WHERE user_id = ? AND target_user_id = ?
    `,
    [userId, targetUserId]
  );

  return row?.status || "none";
};
