
import { Router } from 'express';
import { getAllEvents } from './controller.js';

const router = Router();


router.get('/', getAllEvents);

export default router;