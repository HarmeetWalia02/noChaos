import pool from "../config/db.js";

export const searchUsers = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({
        message: "Search query too short",
      });
    }

    const keyword = `%${q}%`;

    const [rows] = await pool.query(
      `
      SELECT 
        p.user_id,
        p.first_name,
        p.last_name,
        p.username,
        p.age,
        p.location
      FROM profiles p
      WHERE 
        p.username LIKE ?
        OR p.first_name LIKE ?
        OR p.last_name LIKE ?
      LIMIT 20
      `,
      [keyword, keyword, keyword]
    );

    res.json(rows);
  } catch (error) {
    console.error("Search error:", error);
    res.status(500).json({ message: "Search failed" });
  }
};