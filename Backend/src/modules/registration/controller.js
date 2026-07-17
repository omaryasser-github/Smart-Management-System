import { log, error } from '../../config/logger.js';
import { processRegistration } from './services.js';

export const registerUser = async (req, res) => {
    try {
        const { name, email, seat, eventId } = req.body;

        if (!name || !email || !eventId) {
            return res.status(400).json({
                success: false,
                error: "Name, email, and event ID are required"
            });
        }

        const result = await processRegistration({ name, email, seat, eventId });

        if (result.success) {
            log(`User ${name} registered for event ID ${eventId}`);
            return res.status(201).json(result);
        } else {
            return res.status(400).json(result);
        }
    } catch (err) {
        error(`Registration error: ${err.message}`);
        return res.status(500).json({ success: false, error: "Registration failed" });
    }
};