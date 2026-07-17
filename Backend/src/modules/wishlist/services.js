const userWishlists = new Map();

export const fetchWishlist = (userId) => {
  return userWishlists.get(userId) || [];
};

export const updateWishlist = (userId, eventId) => {
  const current = userWishlists.get(userId) || [];
  const exists = current.includes(eventId);
  
  let newWishlist;
  if (exists) {
 
    newWishlist = current.filter(id => id !== eventId);
  } else {
    
    newWishlist = [...current, eventId];
  }
  
  userWishlists.set(userId, newWishlist);
  return newWishlist;
};