import { pool } from "../../config/db.js";

interface EventData {
  title: string;
  description: string;
  category: string;
  date: string;
  location: string;
  total_seats: number;
  price: number;
}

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
