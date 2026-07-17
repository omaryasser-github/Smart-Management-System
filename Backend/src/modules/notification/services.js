import { log } from '../../config/logger.js';

const userNotifications = new Map();


export const sendNotification = (userId, message, type = 'info') => {
  const notification = {
    id: Date.now(),
    userId,
    message,
    type,
    timestamp: new Date().toISOString(),
    read: false
  };

  if (!userNotifications.has(userId)) {
    userNotifications.set(userId, []);
  }
  userNotifications.get(userId).push(notification);

  log(`🔔 Notification sent to user ${userId}: [${type}] ${message}`);
};

export const getNotifications = (userId) => {
  return userNotifications.get(userId) || [];
};