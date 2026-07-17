import { log } from '../../config/logger.js';
import { getNotifications } from './services.js';

export const getNotificationsController = (req, res) => {
  try {
    const userId = 'guest_' + (req.headers['x-user-id'] || Date.now());
    const notifications = getNotifications(userId);
    
    log(`Fetched ${notifications.length} notifications for user ${userId}`);
    res.json({ userId, notifications });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
};