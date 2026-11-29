import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/AppError.js";

export const roleMiddleware = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user?.role === role;

    if (!user){
        throw new AppError("Forbidden", 403);
    } else {
        next()
    }
  };

};
