
import { log } from '../../config/logger.js';
import { filterEvents } from './services.js';

export const getAllEvents = (req, res) => {
  try {
    const { price, location, dateTime } = req.query;
    
    const filters = { price, location, dateTime };
    const filteredEvents = filterEvents(filters);
    
    log(`Fetched ${filteredEvents.length} events with filters: ${JSON.stringify(filters)}`);
    
    res.json(filteredEvents);
  } catch (err) {
    console.error('Error fetching events:', err);
    res.status(500).json({ error: 'Failed to fetch events' });
  }
};