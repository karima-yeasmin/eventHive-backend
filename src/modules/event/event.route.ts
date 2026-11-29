import { Router } from 'express';
import { authMiddleware } from '../../middleware/auth.middleware.js';
import { roleMiddleware } from '../../middleware/role.middleware.js';


const router = Router();
router.post("/", authMiddleware, roleMiddleware("organizer"), )