import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { cancelBooking, createBooking, getMyBookings } from './booking.controller.js';

const router = Router();

router.post("/", authMiddleware, createBooking);
router.get("/", authMiddleware, getMyBookings);
router.patch("/:id/cancel", authMiddleware, cancelBooking)

export default router;