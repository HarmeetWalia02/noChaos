import pool from "../config/db.js";
import {
    getProfileByUserId,
    updateProfile,
} from "../models/profile.model.js";

/* ================= SAVE / UPDATE PROFILE ================= */
export const saveProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { onboarding_step, ...profileData } = req.body;

    // 🔑 ENSURE profile row exists (FIX)
    await pool.query(
      "INSERT IGNORE INTO profiles (user_id) VALUES (?)",
      [userId]
    );

    // 🔁 Update profile fields
    await updateProfile(userId, profileData);

    // 🔁 Update onboarding step
    if (onboarding_step !== undefined) {
      await pool.query(
        "UPDATE users SET onboarding_step = ? WHERE id = ?",
        [onboarding_step, userId]
      );
    }

    return res.status(200).json({
      message: "Profile saved successfully",
    });
  } catch (error) {
    console.error("Profile save error:", error);
    return res.status(500).json({
      message: "Failed to save profile",
    });
  }
};

/* ================= GET SELF PROFILE ================= */
export const getProfile = async (req, res) => {
  try {
    const profile = await getProfileByUserId(req.user.id);
    return res.status(200).json(profile || {});
  } catch (error) {
    console.error("Profile fetch error:", error);
    return res.status(500).json({
      message: "Failed to fetch profile",
    });
  }
};

/* ================= GET OTHER USER PROFILE ================= */
export const getProfileById = async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    if (!userId) {
      return res.status(400).json({ message: "Invalid user id" });
    }

    const profile = await getProfileByUserId(userId);

    // 🔑 Always return object (NO 404 CRASH)
    return res.status(200).json(profile || {});
  } catch (error) {
    console.error("Get profile by id error:", error);
    return res.status(500).json({
      message: "Failed to fetch profile",
    });
  }
};
