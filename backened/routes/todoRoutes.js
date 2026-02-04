import express from "express";
import Todo from "../models/Todo.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/", authMiddleware, async (req, res) => {
  const todo = await Todo.create({
    ...req.body,
    userId: req.user.userId
  });
  res.status(201).json(todo);
});


router.get("/", authMiddleware, async (req, res) => {
  const filter = { userId: req.user.userId };
  if (req.query.status) filter.status = req.query.status;

  const todos = await Todo.find(filter);
  res.json(todos);
});


router.put("/:id", authMiddleware, async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });
  if (todo.userId.toString() !== req.user.userId)
    return res.status(403).json({ message: "Unauthorized" });

  Object.assign(todo, req.body);
  await todo.save();
  res.json(todo);
});


router.delete("/:id", authMiddleware, async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });
  if (todo.userId.toString() !== req.user.userId)
    return res.status(403).json({ message: "Unauthorized" });

  await todo.deleteOne();
  res.json({ message: "Todo deleted" });
});

export default router;
