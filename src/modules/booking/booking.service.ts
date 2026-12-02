import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";

export const createBookingService = async (
  eventId: number,
  userId: number,
  ticketsBooked: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `
        SELECT * FROM events WHERE id = $1 FOR UPDATE
        `,
      [eventId],
    );
    const event = result.rows[0];

    if (!event) {
      throw new AppError("Event not found", 404);
    }

    if (event.organizer_id === userId) {
      throw new AppError("You cannot book your own event", 403);
    }

    if (new Date(event.date).getTime() < new Date().getTime()) {
      throw new AppError("Event has already passed", 400);
    }

    if (event.available_seats < ticketsBooked) {
      throw new AppError("Insufficient seats available", 400);
    }

    const totalPrice = Number(event.price) * ticketsBooked;

    await client.query(
      `UPDATE events SET available_seats = available_seats - $1,
        updated_at = NOW()
        WHERE id = $2`,
      [ticketsBooked, eventId],
    );

    const bookigResult = await client.query(
      `
            INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price, status)
             VALUES ($1, $2, $3, $4, 'confirmed')
             RETURNING *`,
      [eventId, userId, ticketsBooked, totalPrice],
    );

    await client.query("COMMIT");
    return bookigResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const getMyBookingsService = async (userId: number) => {
  const result = await pool.query(
    `SELECT
      b.id,
      b.event_id,
      b.attendee_id,
      b.tickets_booked,
      b.total_price,
      b.status,
      b.created_at,
      json_build_object(
        'id', e.id,
        'title', e.title,
        'date', e.date,
        'location', e.location
      ) AS event
    FROM bookings b
    JOIN events e ON b.event_id = e.id
    WHERE b.attendee_id = $1
    ORDER BY b.created_at DESC`,
    [userId],
  );

  return result.rows;
};

export const cancelBookingService = async (
  bookingId: number,
  userId: number,
) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT * FROM bookings WHERE id = $1 FOR UPDATE`,
      [bookingId],
    );

    const booking = result.rows[0];

    if (!booking) {
      throw new AppError("Booking not found", 404);
    }

    if (booking.attendee_id !== userId) {
      throw new AppError("Forbidden", 403);
    }

    if (booking.status === "cancelled") {
      throw new AppError("Booking is already cancelled", 409);
    }

    const eventResult = await client.query(
      `SELECT date FROM events WHERE id = $1`,
      [booking.event_id],
    );

    const event = eventResult.rows[0];

    if (new Date(event.date).getTime() < Date.now()) {
      throw new AppError("Event has already passed", 400);
    }

const cancelledBooking  =  await client.query(
      `UPDATE bookings
   SET status = 'cancelled', updated_at = NOW()
   WHERE id = $1 
    RETURNING * `,
      [bookingId],
    );

      await client.query(
      `UPDATE events
       SET available_seats = available_seats + $1,
           updated_at = NOW()
       WHERE id = $2`,
      [booking.tickets_booked, booking.event_id],
    );

    await client.query("COMMIT");

    return cancelledBooking.rows[0];

  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
