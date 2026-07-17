import { useState  } from "react";
import EventCard from "../components/EventCard";
import { events } from "../data/EventData";
import { useNavigate } from "react-router-dom";


const EventsGrid = () => {
  const [wishlist, setWishlist] = useState([]);
    const navigate = useNavigate();

  const toggleLike = (eventId) => {
    setWishlist((prev) => {
      if (prev.includes(eventId)) {
        return prev.filter((id) => id !== eventId);
      } else {
        return [...prev, eventId];
      }
    });
  };

  const handleBook = (eventId) => {
    navigate(`/event-registration/${eventId}`);
  };

  return (
    <div className=" max-w-6xl mx-auto align-center justify-center h-auto p-6 m-5 bg-white min-h-screen">
      <h1 className="text-4xl font-bold mb-6 text-left">
        Upcoming
        <span className="text-purple-600"> Events</span>
      </h1>

      <div className="grid lg:grid-cols-3 gap-3">
        {events.map((event) => (
          <EventCard
            key={event.id}
            image={event.image}
            title={event.title}
            date={event.date}
            price={event.price}
            isLiked={wishlist.includes(event.id)}
            onToggleLike={() => toggleLike(event.id)}
            onBook={() => handleBook(event.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default EventsGrid;
