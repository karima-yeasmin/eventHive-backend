import "./types/express.js";
import express from "express";
import authRouter from "./modules/auth/auth.route.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
// import { authMiddleware } from "./middleware/auth.middleware.js";
import eventRouter from "./modules/events/event.route.js";
import bookingRoutes from "./modules/booking/booking.route.js";
import { AppError } from "./utils/AppError.js";

const app = express();

app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventRouter);
app.use("/api/v1/bookings", bookingRoutes);

app.get("/", (req, res) => {
  res.send("EventHive server is running!");
});

app.use((req, res, next) => {
  next(new AppError("Route not found", 404));
});
app.use(errorMiddleware);

export default app;
