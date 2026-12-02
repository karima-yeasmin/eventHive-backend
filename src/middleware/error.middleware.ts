import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";


export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction,) => {
    console.error(err);

    const statusCode = err instanceof AppError ? err.statusCode : 500;

     const message =
    err instanceof AppError
      ? err.message
      : "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
    });
};