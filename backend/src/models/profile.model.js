import pool from "../config/db.js";

/**
 * Update profile fields for a user
 * Only updates fields that are provided
 */
export const updateProfile = async (userId, data) => {
  const fields = [];
  const values = [];

  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      fields.push(`${key} = ?`);
      values.push(value);
    }
  });

  if (!fields.length) return;

  values.push(userId);

  await pool.query(
    `
    UPDATE profiles
    SET ${fields.join(", ")}
    WHERE user_id = ?
    `,
    values
  );
};

/**
 * Get profile by user id
 */
export const getProfileByUserId = async (userId) => {
  const [rows] = await pool.query(
    "SELECT * FROM profiles WHERE user_id = ? LIMIT 1",
    [userId]
  );
  return rows[0];
};
