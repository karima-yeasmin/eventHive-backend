import express from "express";
import authRouter from "./modules/auth/auth.route.js"
import { errorMiddleware } from "./middleware/error.middleware.js";

const app = express();

app.use(express.json());

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("EventHive server is running!");
});
 
// Middleware Error
app.use(errorMiddleware);

export default app;