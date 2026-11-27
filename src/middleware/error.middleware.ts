import type { NextFunction, Request, Response } from "express";
import AppError from "../utils/AppError";

const globalErrorHandler = (err: unknown, req: Request, res: Response, next: NextFunction) => {
  // Json Error
  if (typeof err === "object" &&
    err !== null && "type" in err && err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON format",
    });
  }
  // AppError
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors
    });
  };

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
}

export default globalErrorHandler;