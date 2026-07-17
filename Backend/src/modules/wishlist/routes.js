import { Router } from 'express';
import { getWishlist, toggleWishlist } from './controller.js';

const router = Router();

router.get('/', getWishlist);
router.post('/toggle', toggleWishlist);

export default router;