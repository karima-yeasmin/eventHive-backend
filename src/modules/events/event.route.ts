import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { roleMiddleware } from '../../middleware/role.middleware.js';
import { createEvent, deleteEvent, getAllEvents, getEventById, updateEvent} from './event.controller.js';

const router = Router();


router.get("/", getAllEvents)
router.get("/:id", getEventById)
router.post("/", authMiddleware, roleMiddleware("organizer"), createEvent)
router.patch("/:id", authMiddleware, roleMiddleware("organizer"), updateEvent)
router.delete("/:id", authMiddleware, roleMiddleware("organizer"), deleteEvent)

export default router;