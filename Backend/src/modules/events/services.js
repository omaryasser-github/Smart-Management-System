
import { events } from '../../utils/mockData.js';


const parsePrice = (priceStr) => {
    if (priceStr === 'FREE') return 0;
    const num = priceStr.replace(/[^0-9]/g, '');
    return num ? parseInt(num) : Infinity;
};


const getDateRange = (option) => {
    const now = new Date();
    const end = new Date();

    switch (option) {
        case 'today':
            end.setDate(now.getDate());
            return { start: now, end };
        case 'this_week':
            end.setDate(now.getDate() + (6 - now.getDay()));
            return { start: now, end };
        case 'next_week':
            const nextWeekStart = new Date(now);
            nextWeekStart.setDate(now.getDate() + (7 - now.getDay()));
            const nextWeekEnd = new Date(nextWeekStart);
            nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
            return { start: nextWeekStart, end: nextWeekEnd };
        default:
            return null;
    }
};

export const filterEvents = ({ price, location, dateTime }) => {
    return events.filter(event => {

        if (price) {
            const eventPrice = parsePrice(event.price);
            let match = false;

            switch (price) {
                case 'free':
                    match = event.price === 'FREE';
                    break;
                case 'under50':
                    match = eventPrice > 0 && eventPrice < 50;
                    break;
                case 'over50':
                    match = eventPrice > 50;
                    break;
            }

            if (!match) return false;
        }

        if (location && event.location !== location) {
            return false;
        }

        if (dateTime) {
            const eventDate = new Date(event.date);
            const range = getDateRange(dateTime);

            if (range) {
                if (eventDate < range.start || eventDate > range.end) {
                    return false;
                }
            }
        }
        return true;
    });
};