import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync.js";
import {
  createEventService,
  deleteEventService,
  getAllEventsService,
  getEventByIdService,
  updateEventService,
} from "./event.service.js";
import { AppError } from "../../utils/AppError.js";

// Event create
export const createEvent = catchAsync(async (req: Request, res: Response) => {
  if (
    typeof req.body.title !== "string" ||
    !req.body.title.trim() ||
    typeof req.body.description !== "string" ||
    !req.body.description.trim() ||
    typeof req.body.category !== "string" ||
    !req.body.category.trim() ||
    !req.body.date ||
    typeof req.body.location !== "string" ||
    !req.body.location.trim()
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

// All Event
export const getAllEvents = catchAsync(async (req: Request, res: Response) => {
  const search = req.query.search as string | undefined;

  const events = await getAllEventsService(search);

  res.status(200).json({
    success: true,
    message: "Events retrieved successfully",
    data: events,
  });
});

// Single Event create
export const getEventById = catchAsync(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const event = await getEventByIdService(id);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  res.status(200).json({
    success: true,
    message: "Event retrieved successfully",
    data: event,
  });
});

// updateEvent
export const updateEvent = catchAsync(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    throw new AppError("Invalid event ID", 400);
  }

  const allowedFields = [
    "title",
    "description",
    "category",
    "date",
    "location",
    "total_seats",
    "price",
  ];

  const hasValidField = allowedFields.some(
    (field) => req.body[field] !== undefined,
  );

  if (!hasValidField) {
    throw new AppError("At least one field is required", 400);
  }

  if (
    req.body.total_seats !== undefined &&
    (!Number.isInteger(req.body.total_seats) || req.body.total_seats <= 0)
  ) {
    throw new AppError("Invalid total seats", 400);
  }

  if (
    req.body.price !== undefined &&
    (typeof req.body.price !== "number" || req.body.price < 0)
  ) {
    throw new AppError("Invalid price", 400);
  }

  const event = await updateEventService(id, req.body, req.user!.id);

  res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: event,
  });
});

// Delete Event
export const deleteEvent = catchAsync(async (req: Request, res: Response) => {
  const id = Number(req.params.id);

 if (!Number.isInteger(id) || id <= 0) {
      throw new AppError("Invalid event ID", 400);
    }

    await deleteEventService(id, req.user!.id);

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: null,
    });
});
