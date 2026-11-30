import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync.js";
import { createEventService, getAllEventsService } from "./event.service.js";
import { AppError } from "../../utils/AppError.js";

export const createEvent = catchAsync(async (req: Request, res: Response) => {
  if (
    !req.body.title ||
    !req.body.description ||
    !req.body.category ||
    !req.body.date ||
    !req.body.location
  ) {
    throw new AppError("All required fields are required", 400);
  }

  if (
    typeof req.body.total_seats !== "number" ||
    req.body.total_seats <= 0 ||
    typeof req.body.price !== "number" ||
    req.body.price < 0
  ) {
    throw new AppError("Invalid total seats or price", 400);
  }

  const organizerId = req.user!.id;

  const event = await createEventService(req.body, organizerId);
  res.status(201).json({
    success: true,
    message: "Event created successfully",
    data: event,
  });
});

export const getAllEvents = catchAsync(async (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;

  const events = await getAllEventsService(search);

  res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: events,
  });
});
