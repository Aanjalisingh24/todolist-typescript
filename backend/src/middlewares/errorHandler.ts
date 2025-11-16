import { Request, Response, NextFunction } from "express";
import ErrorLog from "../models/ErrorLog";

export const errorHandler = async (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await ErrorLog.create({
      message: err.message,
      stack: err.stack,
      route: req.originalUrl,
      time: new Date(),
    });
  } catch (logError) {
    console.error("Failed to log error:", logError);
  }

  res.status(500).json({ message: "Internal Server Error" });
};
