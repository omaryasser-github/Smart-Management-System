import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

const EventCard = ({ image, title, date, price, eventId, onBook }) => {
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/wishlist");
        const data = await res.json();
        setIsLiked(data.wishlist.includes(eventId));
      } catch (err) {
        console.error("Failed to fetch wishlist");
      }
    };
    fetchWishlist();
  }, [eventId]);

  const toggleLike = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/wishlist/toggle",
        {
          method: "POST",
          headers: { 'Content-Type': "application/json" ,  'x-user-id': getUserId()  },
          body: JSON.stringify({ eventId }),
           
        }
      );

      if (response.ok) {
        setIsLiked((prev) => !prev);
      }
    } catch (err) {
      console.error("Failed to update wishlist");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden max-w-sm mx-auto">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-48 object-cover" />
        <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded-full">
          {price}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-1">{title}</h3>
        <p className="text-purple-600 text-sm font-medium mb-4">{date}</p>

        <div className="flex justify-between items-center">
          <button
            onClick={toggleLike}
            className="h-6 w-6 cursor-pointer transition"
          >
            {isLiked ? (
              <Heart className="fill-red-500" fill="currentColor" />
            ) : (
              <Heart className="text-gray-400" />
            )}
          </button>

          <button
            onClick={() => onBook(eventId)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
