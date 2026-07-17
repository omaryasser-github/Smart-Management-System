import { events } from '../../utils/mockData.js';
import { sendNotification } from '../notification/services.js';

const BOOKED_SEATS = new Set([
  '0-0', '0-1', '0-2',
  '1-9', '1-10', '1-11'
]);

export const processBooking = ({ name, email, seat, eventId, payment }) => {
  const event = events.find(e => e.id === Number(eventId));
  if (!event) {
    return { success: false, error: "Event not found" };
  }

  if (BOOKED_SEATS.has(seat)) {
    return { success: false, error: "Seat is already booked" };
  }

  const paymentAmount = event.price === "FREE" ? 0 : parseInt(event.price.replace(/[^0-9]/g, ''));
  BOOKED_SEATS.add(seat);


  const booking = {
    id: Date.now(),
    eventId: event.id,
    eventName: event.title,
    name,
    email,
    seat,
    paymentAmount,
    timestamp: new Date().toISOString()
  };


  sendNotification(
    'hello user', 
    `🎉 Your booking for "${event.title}" is confirmed!`,
    'booking_success'
  );

  return {
    success: true,
    message: "Booking and payment completed successfully",
    booking,
    paymentAmount: `$${paymentAmount}`
  };
};