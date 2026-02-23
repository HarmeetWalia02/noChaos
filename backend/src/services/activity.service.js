import pool from '../config/db.js';

export const createActivity = async ({
  actorId,
  targetId,
  type,
  entityId = null,
}) => {
  await pool.query(
    `
    INSERT INTO activities (actor_id, target_id, type, entity_id)
    VALUES (?, ?, ?, ?)
    `,
    [actorId, targetId, type, entityId]
  );
};
