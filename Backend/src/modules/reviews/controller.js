import { log } from '../../config/logger.js';
import { submitReview } from './services.js';

export const submitReviewController = (req, res) => {
  try {
    const { eventId, rating, feedback, userId } = req.body;

    if (!eventId || !rating || !userId) {
      return res.status(400).json({ 
        success: false, 
        error: "Event ID, rating, and user ID are required" 
      });
    }

    const result = submitReview({ eventId, rating, feedback, userId });

    if (result.success) {
      res.status(201).json(result);
    } else {
      res.status(400).json(result);
    }
  } catch (err) {
    log(`Error submitting review: ${err.message}`);
    res.status(500).json({ success: false, error: "Failed to submit review" });
  }
};