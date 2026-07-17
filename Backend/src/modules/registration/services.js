import { events } from '../../utils/mockData.js';

export const processRegistration = ({ name, email, seat, eventId }) => {
    const event = events.find(e => e.id === Number(eventId));
    if (!event) {
        return { success: false, error: "Event not found" };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return { success: false, error: "Invalid email format" };
    }

    return {
        success: true,
        message: "Registration successful",
        data: {
            userId: Date.now(),
            name,
            email,
            seat: seat || "N/A",
            eventId: event.id,
            eventName: event.title
        }
    };
};