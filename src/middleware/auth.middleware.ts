import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { AppError } from "../utils/AppError.js";
import { env } from '../config/env.js';



type JwtPayload = {
    id: number,
    role: string,
};

 export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
     
    if (!authHeader) {
        throw new AppError("Unauthorized", 401);
    };

    const token = authHeader.startsWith("Bearer ")?
        authHeader.split(" ") [1]: authHeader;
     
    if (!token) {
        throw new AppError("Unauthorized", 401)
    }

   try {const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
   req.user = {
    id: decoded.id,
    role: decoded.role
    } 
    next();

   } catch (error){
    throw new AppError("Invalid or expired token", 401);
   }
};