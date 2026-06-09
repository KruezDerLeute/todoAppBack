import Task from "../model/task.ts";
import jwt from "jsonwebtoken";
import { Router } from "express";
import type { Request, Response, NextFunction } from "express";

const taskRouters = Router();

function protect(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided." });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
    (req as any).user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}

taskRouters.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ user: (req as any).user.id });
  res.json({ tasks });
});

taskRouters.get("/:tid", protect, async (req, res) => {
  const task = await Task.findById(req.params.tid);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
});

taskRouters.post("/", protect, async (req, res) => {
  const { title, description, priority, status, category, deadline } = req.body;
  const task = await Task.create({
    title,
    description,
    priority,
    status,
    category,
    deadline,
    user: (req as any).user.id,
  });
  res.status(201).json({ task });
});

taskRouters.put("/:tid", protect, async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.tid,
    { $set: req.body },
    { new: true },
  );
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
});

taskRouters.delete("/:tid", protect, async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.tid);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
});

export default taskRouters;
