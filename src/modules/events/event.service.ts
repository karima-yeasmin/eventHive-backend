import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";

interface EventData {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}

interface UpdateEventData {
  title?: string;
  description?: string;
  category?: string;
  date?: string;
  location?: string;
  total_seats?: number;
  price?: number;
}

// create Event
export const createEventService = async (
  eventData: EventData,
  organizerId: number,
) => {
  const result = await pool.query(
    `
        INSERT INTO events (title, description, category, date, location,  total_seats,
        available_seats, price, organizer_id)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING * 
        `,
    [
      eventData.title,
      eventData.description,
      eventData.category,
      eventData.date,
      eventData.location,
      eventData.total_seats,
      eventData.total_seats,
      eventData.price,
      organizerId,
    ],
  );
  return result.rows[0];
};

// All Event
export const getAllEventsService = async (search?: string) => {
  if (search) {
    const result = await pool.query(
      `SELECT * FROM events 
    WHERE title ILIKE $1
    OR description ILIKE $1
    ORDER BY created_at DESC `,
      [`%${search}%`],
    );
    return result.rows;
  }

  const result = await pool.query(
    `SELECT * FROM events
     ORDER BY created_at DESC`,
  );

  return result.rows;
};

// Single Event create
export const getEventByIdService = async (id: number) => {
  const result = await pool.query(
    `
    SELECT events.*, json_build_object(
  'id', users.id,
  'name', users.name,
  'email', users.email
   ) AS organizer
    FROM events
    JOIN users ON events.organizer_id = users.id
    WHERE events.id = $1;
    `,
    [id],
  );

  return result.rows[0];
};

// Update Event create
export const updateEventService = async (
  id: number,
  eventData: UpdateEventData,
  organizerId: number,
) => {
  const event = await getEventByIdService(id);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  if (event.organizer_id !== organizerId) {
    throw new AppError("Forbidden", 403);
  }

  const bookingResult = await pool.query(
    `SELECT COALESCE(SUM(tickets_booked), 0) AS sold_seats
   FROM bookings
   WHERE event_id = $1
   AND status = 'confirmed'`,
    [id],
  );

  const soldSeats = Number(bookingResult.rows[0].sold_seats);

  if (
    eventData.total_seats !== undefined &&
    eventData.total_seats < soldSeats
  ) {
    throw new AppError("Total seats cannot be less than booked seats", 400);
  }

  const availableSeats =
    eventData.total_seats !== undefined
      ? eventData.total_seats - soldSeats
      : event.available_seats;

  const result = await pool.query(
    `UPDATE events 
    SET title =  COALESCE($1, title),
     description = COALESCE($2, description),
     category = COALESCE($3, category),
     date = COALESCE($4, date),
     location = COALESCE($5, location),
     total_seats = COALESCE($6, total_seats),
     price = COALESCE($7, price),
     available_seats = $8,
     updated_at = NOW()
   WHERE id = $9 RETURNING *`,
    [
      eventData.title ?? null,
      eventData.description ?? null,
      eventData.category ?? null,
      eventData.date ?? null,
      eventData.location ?? null,
      eventData.total_seats ?? null,
      eventData.price ?? null,
      availableSeats,
      id,
    ],
  );

  return result.rows[0];
};

// Delete Event
export const deleteEventService = async (id: number, organizerId: number) => {
  const event = await getEventByIdService(id);

  if (!event) {
    throw new AppError("Event not found", 404);
  }

  if (event.organizer_id !== organizerId) {
    throw new AppError("Forbidden", 403);
  }

  const result = await pool.query(
    `SELECT COUNT(*) AS booking_count
FROM bookings
WHERE event_id = $1
AND status = 'confirmed'`,
    [id],
  );

  const confirmedBookings = Number(result.rows[0].booking_count);

  if (confirmedBookings > 0) {
    throw new AppError("Cannot delete event with confirmed bookings", 400);
  }

  const eventDelete = await pool.query(
    `DELETE FROM events
      WHERE id = $1 
      RETURNING * `,
    [id],
  );

  return eventDelete.rows[0];
};
