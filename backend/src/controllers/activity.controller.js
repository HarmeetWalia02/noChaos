import pool from "../config/db.js";

export const getMyActivities = async (req, res) => {
  try {
    const userId = req.user.id;

    const [rows] = await pool.query(
      `
     SELECT 
        a.id,
        a.type,
        a.created_at,
        a.entity_id,
        p.user_id AS actor_id,
        CONCAT(
          COALESCE(p.first_name, ''),
          ' ',
          COALESCE(p.last_name, '')
        ) AS name
      FROM activities a
      JOIN profiles p ON p.user_id = a.actor_id
      WHERE a.target_id = ?
      ORDER BY a.created_at DESC
      `,
      [userId]
    );
    

    return res.status(200).json(rows);

  } catch (err) {
    console.error("Activity fetch error:", err);
    return res.status(500).json({
      message: "Failed to fetch activity"
    });
  }
};
