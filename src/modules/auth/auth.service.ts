import { pool } from '../../config/db.js';
import bcrypt from "bcrypt"
import { AppError } from '../../utils/AppError.js';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';

export const findUserByEmail = async (email: string) => {
    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1", [email]
    );
    return result.rows[0];
};

export const hashedPassword = async (password: string) => {
    const hashedPassword = await bcrypt.hash(password, 10);
    return hashedPassword ;
};
 
export const signupUser = async (userData: {
    name: string;
    email: string;
    password: string;
    role: "attendee" | "organizer";
}) => {
    const existingUser = await findUserByEmail(userData.email);

    if (existingUser) {
        throw new AppError("Email already exists", 409);
    };

    const password = await hashedPassword(userData.password);
    const result = await pool.query(
        `INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        RETURNING id, name, email, role, created_at, updated_at`,
        [userData.name, userData.email, password, userData.role]
    );

    return result.rows[0];
};

export const loginUser = async (userData: {
    email: string;
    password: string;
}) => {
    const existingUser = await findUserByEmail(userData.email);

    if (!existingUser) {
         throw new AppError("Invalid email or password", 401);
    };

    const isMatch = await bcrypt.compare(userData.password, existingUser.password)
    if(!isMatch) {
        throw new AppError("Invalid email or password", 401)
    }

    const token = jwt.sign(
        {
            id: existingUser.id,
            role: existingUser.role
        },
        env.JWT_SECRET, {
            expiresIn: "7d"
        }
    )
    return {token, user: {
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        role: existingUser.role
    }}
};