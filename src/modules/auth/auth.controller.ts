import type { Request, Response } from "express";
import { signupUser, loginUser } from './auth.service.js';
import {catchAsync} from "../../utils/catchAsync.js"
import { AppError } from "../../utils/AppError.js";

export const signup = catchAsync(async(req: Request, res: Response) => {
    const { name, email, password, role } = req.body;
    
    if( typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password){
        throw new AppError("Name, email and password are required", 400);
    }

    //Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
    throw new AppError("Invalid email format", 400);
    };

    //password
    if (password.length < 8) {
    throw new AppError(
      "Password must be at least 8 characters long",
      400
    );
  }

  // Default role
  const userRole = role ?? "attendee";

  // Role 
  if (
    typeof userRole !== "string" ||
    !["attendee", "organizer"].includes(userRole)
  ) {
    throw new AppError("Invalid role", 400);
  }

  // Create user
  const user = await signupUser({
    name: name.trim(),
    email: email.trim(),
    password,
    role: userRole as "attendee" | "organizer",
  });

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