import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync.js";
import { createEventService, deleteEventService, getAllEventsService, getEventByIdService, updateEventService } from "./event.service.js";
import { AppError } from "../../utils/AppError.js";

// Event create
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
export const getEventById = catchAsync(async(req: Request, res: Response) =>{
  const id = Number(req.params.id);

  const event = await getEventByIdService(id);

  if (!event) {
    throw new AppError("Event not found", 404)
  };

  res.status(200).json({
    success: true,
    message: "Event retrieved successfully",
    data: event,
  });
});       


// updateEvent 
export const updateEvent = catchAsync(async(req: Request, res: Response) => {
  const id = Number(req.params.id);

  const event = await updateEventService(id, req.body, req.user!.id);

   res.status(200).json({
    success: true,
    message: "Event updated successfully",
    data: event,
  });
});


// Delete Event 
export const deleteEvent = catchAsync(async(req: Request, res: Response)=> {
  const id = Number(req.params.id);

  const event = await deleteEventService(id, req.user!.id)

  res.status(200).json({
    success: true,
    message: "Event deleted successfully",
    data: event,
  });
});
