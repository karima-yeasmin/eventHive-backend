
import {Pool} from "pg";
import { env } from './env.js';


export const pool = new Pool({
    connectionString: env.DATABASE_URL,
});

export const initDB = async () => {
  try {
    await pool.query("SELECT 1");
    console.log("Database connected!");
  }catch (error){
    console.error("Database connection failed!", error);
    throw error
  }
};