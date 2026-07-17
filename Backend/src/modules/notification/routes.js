import { Router } from 'express';
import { getNotificationsController } from './controller.js';

const router = Router();

router.get('/', getNotificationsController); 

export default router;