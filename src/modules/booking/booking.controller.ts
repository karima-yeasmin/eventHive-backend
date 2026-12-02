import type { Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync.js";
import { AppError } from "../../utils/AppError.js";
import {
  cancelBookingService,
  createBookingService,
  getMyBookingsService,
} from "./booking.service.js";

export const createBooking = catchAsync(async (req: Request, res: Response) => {
  const { event_id, tickets_booked } = req.body;

  if (
    !Number.isInteger(event_id) ||
    event_id <= 0 ||
    !Number.isInteger(tickets_booked) ||
    tickets_booked <= 0
  ) {
    throw new AppError("Invalid booking data", 400);
  }

  const userId = req.user!.id;

  const booking = await createBookingService(event_id, userId, tickets_booked);

  res.status(201).json({
    success: true,
    message: "Tickets booked successfully",
    data: booking,
  });
});

export const getMyBookings = catchAsync(async (req: Request, res: Response) => {
  const userId = req.user!.id;

  const bookings = await getMyBookingsService(userId);

  res.status(200).json({
    success: true,
    message: "Bookings retrieved successfully",
    data: bookings,
  });
});

export const cancelBooking = catchAsync(async (req: Request, res: Response) => {
  const bookingId = Number(req.params.id);

  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    throw new AppError("Invalid booking ID", 400);
  }

  const userId = req.user!.id;

  const booking = await cancelBookingService(bookingId, userId);

  res.status(200).json({
    success: true,
    message: "Booking cancelled successfully",
    data: booking,
  });
});
