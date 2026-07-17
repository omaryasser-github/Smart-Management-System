
import { log, error } from '../../config/logger.js';
import { processBooking } from './services.js';

export const createBooking = async (req, res) => {
    try {
        const { name, email, seat, eventId, payment } = req.body;


        if (!name || !email || !seat || !eventId || !payment) {
            return res.status(400).json({
                success: false,
                error: "Missing required booking or payment details"
            });
        }

        const result = await processBooking({ name, email, seat, eventId, payment });

        if (result.success) {
            log(`Booking confirmed for Event ${eventId} by ${name}`);
            log(`Payment simulated: ${result.paymentAmount}`);
            return res.status(201).json(result);
        } else {
            return res.status(400).json(result);
        }
    } catch (err) {
        error(`Booking error: ${err.message}`);
        return res.status(500).json({ success: false, error: "Booking failed" });
    }
};