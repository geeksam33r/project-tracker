const pool = require("../config/db");

const createTask = async (title, projectId, assigneeId, status = "todo", dueDate) => {
  const result = await pool.query(
    `
    INSERT INTO tasks (title, project_id, assignee_id, status, due_date)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
    `,
    [title, projectId, assigneeId, status, dueDate]
  );
  return result.rows[0];
};

const getTasksByProject = async (projectId) => {
  const result = await pool.query(
    `
    SELECT t.*, u.name AS assignee_name
    FROM tasks t
    LEFT JOIN users u ON t.assignee_id = u.id
    WHERE t.project_id = $1
  `,
    [projectId]
  );
  return result.rows;
};

const updateTaskStatus = async (id, status) => {
  const result = await pool.query(
    `
    UPDATE tasks
    SET status = $1, updated_at = NOW()
    WHERE id = $2
    RETURNING *
  `,
    [status, id]
  );
  return result.rows[0];
};

const getOverdueTasks = async () => {
  const result = await pool.query(`
    SELECT t.*, p.name AS project_name
    FROM tasks t
    JOIN projects p ON t.project_id = p.id
    WHERE t.due_date < NOW() AND t.status != 'done'
  `);
  return result.rows;
};

module.exports = {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  getOverdueTasks,
};