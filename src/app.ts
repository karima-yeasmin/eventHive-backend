import express from "express";
import authRouter from "./modules/auth/auth.route.js"
import { errorMiddleware } from "./middleware/error.middleware.js";
import { authMiddleware } from "./middleware/auth.middleware.js";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRouter);

app.get("/", (req, res) => {
  res.send("EventHive server is running!");
});

// app.get("/api/auth/me", authMiddleware, (req, res) => {})

app.get("/test-auth", authMiddleware, (req, res) => {
  res.json({
    success: true,
    user: req.user
  });
});
 
// Middleware Error
app.use(errorMiddleware);

export default app;