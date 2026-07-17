import { Router } from 'express';
import { submitReviewController } from './controller.js';

const router = Router();

router.post('/', submitReviewController);

export default router;