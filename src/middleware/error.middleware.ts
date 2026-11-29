import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";


export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction,) => {
    console.log(err);

    const statusCode = err instanceof AppError ? err.statusCode : 500;
    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error",
    });
};