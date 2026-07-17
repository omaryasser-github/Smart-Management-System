
import { log } from '../../config/logger.js';

const reviews = [];

export const submitReview = ({ eventId, rating, feedback, userId }) => {
  if (rating < 1 || rating > 5) {
    return { success: false, error: "Rating must be between 1 and 5" };
  }

  const review = {
    id: Date.now(),
    eventId,
    rating,
    feedback,
    userId,
    timestamp: new Date().toISOString()
  };

  reviews.push(review);
  log(`⭐ Review submitted by user ${userId} for event ${eventId}: Rating ${rating}/5`);

  return { success: true, review };
};