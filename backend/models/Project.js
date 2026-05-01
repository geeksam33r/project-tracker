const pool = require("../config/db");

const createProject = async (name, description, ownerId) => {
  const result = await pool.query(
    `
    INSERT INTO projects (name, description, owner_id)
    VALUES ($1, $2, $3)
    RETURNING id, name, description, owner_id, created_at
  `,
    [name, description, ownerId]
  );
  return result.rows[0];
};

const getProjectsByOwner = async (ownerId) => {
  const result = await pool.query(
    `
    SELECT p.*, u.name AS owner_name
    FROM projects p
    JOIN users u ON p.owner_id = u.id
    WHERE p.owner_id = $1
  `,
    [ownerId]
  );
  return result.rows;
};

const getProjectById = async (id) => {
  const result = await pool.query(
    `
    SELECT p.*, u.name AS owner_name
    FROM projects p
    JOIN users u ON p.owner_id = u.id
    WHERE p.id = $1
  `,
    [id]
  );
  return result.rows[0];
};

module.exports = {
  createProject,
  getProjectsByOwner,
  getProjectById,
};