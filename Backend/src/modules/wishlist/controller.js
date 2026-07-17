import { log } from '../../config/logger.js';
import { fetchWishlist, updateWishlist } from './services.js';


export const getWishlist = (req, res) => {
    try {
        const userId = 'guest_' + (req.headers['x-user-id'] || Date.now());
        const wishlist = fetchWishlist(userId);

        log(`Fetched wishlist for user ${userId}: [${wishlist.join(', ')}]`);
        res.json({ userId, wishlist });
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch wishlist' });
    }
};

export const toggleWishlist = (req, res) => {
    try {
        const { eventId } = req.body;
        const userId = 'guest_' + (req.headers['x-user-id'] || Date.now());

        if (!eventId) {
            return res.status(400).json({ error: 'Event ID is required' });
        }

        const newWishlist = updateWishlist(userId, Number(eventId));
        const action = newWishlist.includes(Number(eventId)) ? 'Added' : 'Removed';

        log(`${action === 'Added' ? '❤️' : ''} ${action} event ${eventId} to wishlist for user ${userId}`);

        res.json({ wishlist: newWishlist });
    } catch (err) {
        res.status(500).json({ error: 'Failed to update wishlist' });
    }
};