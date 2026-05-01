const express = require("express");
const Task = require("../models/Task");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

// ✅ CREATE TASK (UPDATED with dueDate)
router.post("/", authenticate, async (req, res) => {
  const { title, projectId, assigneeId, status = "todo", dueDate } = req.body;

  try {
    const task = await Task.createTask(
      title,
      projectId,
      assigneeId,
      status,
      dueDate
    );
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET TASKS BY PROJECT
router.get("/project/:projectId", authenticate, async (req, res) => {
  try {
    const tasks = await Task.getTasksByProject(req.params.projectId);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ UPDATE TASK STATUS
router.patch("/:id/status", authenticate, async (req, res) => {
  const { status } = req.body;

  try {
    const task = await Task.updateTaskStatus(req.params.id, status);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ GET OVERDUE TASKS (ADMIN ONLY)
router.get("/overdue", authenticate, async (req, res) => {
  if (req.user.role !== "Admin")
    return res.status(403).json({ error: "Forbidden: Admin only" });

  try {
    const tasks = await Task.getOverdueTasks();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;