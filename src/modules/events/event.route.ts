import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { roleMiddleware } from '../../middleware/role.middleware.js';
import { createEvent } from './event.controller.js';

const router = Router();
router.post("/", authMiddleware, roleMiddleware("organizer"), createEvent)
export default router;