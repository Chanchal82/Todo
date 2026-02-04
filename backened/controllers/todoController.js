import Todo from "../models/Todo.js";

export const createTodo = async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
    user: req.user.id
  });
  res.json(todo);
};

export const getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user.id });
  res.json(todos);
};

export const updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (todo.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Unauthorized" });

  todo.status = todo.status === "Pending" ? "Completed" : "Pending";
  await todo.save();
  res.json(todo);
};

export const deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  if (todo.user.toString() !== req.user.id)
    return res.status(403).json({ message: "Unauthorized" });

  await todo.deleteOne();
  res.json({ message: "Deleted" });
};
