import express, { Request, Response, NextFunction } from "express";
import { AppError } from "@/utils/AppError";

export function errorHandler(
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  res.status(500).json({
    status: "error",
    message: error.message || "Erro interno no servidor",
  });
}
