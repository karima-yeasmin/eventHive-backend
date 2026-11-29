import type { Request, Response } from "express";
import { signupUser } from './auth.service.js';
import {catchAsync} from "../../utils/catchAsync.js"
import { loginUser } from './auth.service.js';

export const signup = catchAsync(async(req: Request, res: Response) => {
    const user = await signupUser (req.body);
    
    res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: user,
    });
});
 
export const login = catchAsync(async(req: Request, res: Response) => {
    const user = await loginUser (req.body);

    res.status(200).json({
        success: true,
        message: "Login successful",
        data: user,
    });
})