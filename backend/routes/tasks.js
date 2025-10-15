import express from "express";
import { readDB, writeDB } from "../utils/db.js";
import { verifyToken } from "./auth.js";

const router = express.Router();

// Get tasks
router.get("/", verifyToken, (req, res) => {
  const db = readDB();
  const tasks = db.tasks.filter(t => t.userId === req.user.id);
  res.json(tasks);
});

// Create task
router.post("/", verifyToken, (req, res) => {
  const db = readDB();
  const newTask = { id: Date.now().toString(), title: req.body.title, userId: req.user.id };
  db.tasks.push(newTask);
  writeDB(db);
  res.json(newTask);
});

// Update task
router.put("/:id", verifyToken, (req, res) => {
  const db = readDB();
  const task = db.tasks.find(t => t.id === req.params.id && t.userId === req.user.id);
  task.title = req.body.title;
  writeDB(db);
  res.json(task);
});

// Delete task
router.delete("/:id", verifyToken, (req, res) => {
  const db = readDB();
  db.tasks = db.tasks.filter(t => t.id !== req.params.id || t.userId !== req.user.id);
  writeDB(db);
  res.json({ msg: "Task deleted" });
});

export default router;
