import dotenv from "dotenv";

dotenv.config();
const required = ["DATABASE_URL", "JWT_SECRET"] as const;
for (const key of required) {
  if (!process.env[key]) {
    throw new Error(`Missing required env variable: ${key}`);
  }
}

const port = Number(process.env.PORT) || 8000;

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error("Invalid PORT value");
}

export const env = {
   PORT: port,
  DATABASE_URL: process.env.DATABASE_URL as string,
  JWT_SECRET: process.env.JWT_SECRET as string,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || "7d",
};
