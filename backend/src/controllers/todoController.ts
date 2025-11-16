import { Request, Response } from "express";
import Todo from "../models/todoModel";


export const getTodos = async (req: any, res: Response) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });
    res.json(todos);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const createTodo = async (req: any, res: Response) => {
  try {
    const todo = await Todo.create({
      text: req.body.text,
      completed: false,
      userId: req.user.id
    });

    res.status(201).json(todo);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const deleteTodo = async (req: any, res: Response) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const toggleTodo = async (req: any, res: Response) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) return res.status(404).json({ message: "Not found" });

    todo.completed = !todo.completed;
    await todo.save();

    res.json(todo);
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

export const setIncomplete = async (req: Request, res: Response) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { completed: false },
      { new: true }
    );
    res.json(todo);
  } catch {
    res.status(500).json({ message: "Error updating todo" });
  }
};

export const updateTodo = async (req: any, res: Response) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { text: req.body.text },
      { new: true }
    );

    res.json(todo);
  } catch {
    res.status(500).json({ message: "Error updating todo" });
  }
};
