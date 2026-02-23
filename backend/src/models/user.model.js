import pool from "../config/db.js";

/**
 * Create user (Signup Step 0)
 */
export const createUser = async ({ email, password }) => {
  const [result] = await pool.query(
    "INSERT INTO users (email, password, onboarding_step) VALUES (?, ?, 0)",
    [email, password]
  );

  return {
    id: result.insertId,
    email,
    onboarding_step: 0,
  };
};

/**
 * Find user by email (Login)
 */
export const findUserByEmail = async (email) => {
  const [rows] = await pool.query(
    "SELECT id, email, password, onboarding_step FROM users WHERE email = ? LIMIT 1",
    [email]
  );

  return rows[0];
};
