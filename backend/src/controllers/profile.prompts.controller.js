import pool from "../config/db.js";

/* =========================================================
   SAVE OR UPDATE PROMPT
   ========================================================= */
export const savePrompt = async (req, res) => {
  try {
    const userId = req.user.id;
    const { category, question, answer, is_visible } = req.body;

    if (!category || !question) {
      return res.status(400).json({
        message: "Category and question are required",
      });
    }

    await pool.query(
      `
      INSERT INTO profile_prompts
        (user_id, category, question, answer, is_visible)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        answer = VALUES(answer),
        is_visible = VALUES(is_visible),
        category = VALUES(category)
      `,
      [
        userId,
        category,
        question,
        answer || "",
        is_visible ?? true,
      ]
    );

    return res.status(200).json({
      message: "Prompt saved successfully",
    });
  } catch (error) {
    console.error("Save prompt error:", error);
    return res.status(500).json({
      message: "Failed to save prompt",
    });
  }
};

/* =========================================================
   GET LOGGED-IN USER PROMPTS (EDITOR)
   ========================================================= */
export const getMyPrompts = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      `
      SELECT
        id,
        category,
        question,
        answer,
        is_visible,
        created_at
      FROM profile_prompts
      WHERE user_id = ?
      ORDER BY created_at DESC
      `,
      [userId]
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Get my prompts error:", error);
    return res.status(500).json({
      message: "Failed to fetch prompts",
    });
  }
};

/* =========================================================
   GET VISIBLE PROMPTS BY USER (PROFILE / PREVIEW)
   ========================================================= */
export const getPromptsByUserId = async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    if (!userId) {
      return res.status(400).json({
        message: "Invalid user id",
      });
    }

    const [rows] = await pool.query(
      `
      SELECT
        category,
        question,
        answer
      FROM profile_prompts
      WHERE user_id = ?
        AND is_visible = 1
        AND answer <> ''
      ORDER BY created_at DESC
      `,
      [userId]
    );

    return res.status(200).json(rows);
  } catch (error) {
    console.error("Get prompts by user error:", error);
    return res.status(500).json({
      message: "Failed to fetch prompts",
    });
  }
};
