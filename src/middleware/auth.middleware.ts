import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { AppError } from "../utils/AppError.js";
import { env } from '../config/env.js';



type JwtPayload = {
    id: number,
    role: "attendee" | "organizer";
};

 export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
     
    if (!authHeader) {
        throw new AppError("Unauthorized", 401);
    };

    const parts = authHeader.split(" ");

  const token =
    parts.length === 2 && parts[0] === "Bearer"
      ? parts[1]
      : parts.length === 1
        ? parts[0]
        : null;
     
    if (!token) {
        throw new AppError("Unauthorized", 401)
    }

  try {
  const decoded = jwt.verify(token, env.JWT_SECRET);

  if (
    typeof decoded === "string" ||
    !Number.isInteger(decoded.id) ||
    decoded.id <= 0 ||
    !["attendee", "organizer"].includes(decoded.role)
  ) {
    throw new AppError("Invalid token payload", 401);
  }

  const user = decoded as JwtPayload;

  req.user = {
    id: user.id,
    role: user.role,
  };

  next();

} catch (error) {
  if (error instanceof AppError) {
    throw error;
  }

  throw new AppError("Invalid or expired token", 401);
}
};