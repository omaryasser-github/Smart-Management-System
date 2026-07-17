// backend/app.js
import express from 'express';
import cors from 'cors';

// Import modules
import eventRoutes from './modules/events/routes.js';
import registrationRoutes from './modules/registration/routes.js';
import wishlistRoutes from './modules/wishlist/routes.js';
import bookingRoutes from './modules/booking/routes.js';
import notificationRoutes from './modules/notification/routes.js';
import reviewRoutes from './modules/reviews/routes.js';


const app = express();
app.use(cors());
app.use(express.json());

// Mount routes
app.use('/api/events', eventRoutes);
app.use('/api/registration', registrationRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/booking', bookingRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/reviews', reviewRoutes);

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

export default app;