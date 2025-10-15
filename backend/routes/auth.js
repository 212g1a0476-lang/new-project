import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { readDB, writeDB } from "../utils/db.js";

const router = express.Router();

// Middleware
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ msg: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// Signup
router.post("/signup", async (req, res) => {
  const { email, password } = req.body;
  const db = readDB();
  if (db.users.find(u => u.email === email)) return res.status(400).json({ msg: "User exists" });

  const hash = await bcrypt.hash(password, 10);
  const newUser = { id: Date.now().toString(), email, password: hash };
  db.users.push(newUser);
  writeDB(db);
  res.json({ msg: "User created" });
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const db = readDB();
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(400).json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(400).json({ msg: "Invalid password" });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.json({ token });
});

// Get profile
router.get("/profile", verifyToken, (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  res.json({ id: user.id, email: user.email });
});

// Update profile
router.put("/profile", verifyToken, (req, res) => {
  const db = readDB();
  const user = db.users.find(u => u.id === req.user.id);
  user.email = req.body.email;
  writeDB(db);
  res.json({ id: user.id, email: user.email });
});

export default router;
