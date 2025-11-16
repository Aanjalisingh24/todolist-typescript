import express, { Request, Response, NextFunction } from "express";
import {
  getTodos,
  createTodo,
  deleteTodo,
  toggleTodo,
  setIncomplete,
  updateTodo
} from "../controllers/todoController";

import { verifyToken } from "../middlewares/authMiddleware";

const router = express.Router();

router.get("/todos", verifyToken, getTodos);
router.post("/todos", verifyToken, createTodo);
router.delete("/todos/:id", verifyToken, deleteTodo);
router.patch("/todos/:id/toggle", verifyToken, toggleTodo);
router.patch("/todos/:id/incomplete", verifyToken, setIncomplete);
router.patch("/todos/:id", verifyToken, updateTodo);

router.get("/test-error", (req: Request, res: Response, next: NextFunction) => {
  next(new Error("Testing error logging system"));
});

export default router;
