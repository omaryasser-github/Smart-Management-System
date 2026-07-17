import { useState, useEffect } from "react";
import HomeImage from "../assets/Home.png";
import Footer from "../components/Footer";
import Logo from "../components/logo";
import IconNav from "../components/Navbar";
import EventCard from "../components/EventCard";
import  {events}  from "../data/EventData";

const WishlistPage = () => {
  const [wishlistEvents, setWishlistEvents] = useState([]);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/wishlist");
        const { wishlist } = await res.json();

        const eventsWithImages = wishlist
          .map((id) => {
            const fe = events.find((e) => e.id === id);
            return fe ? { ...fe, eventId: fe.id } : null;
          })
          .filter(Boolean);

        setWishlistEvents(eventsWithImages);
      } catch (err) {
        console.error("Failed to fetch wishlist");
      }
    };

    fetchWishlist();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-row justify-between items-center my-8 mx-12">
        <Logo />
        <IconNav />
      </div>

      <div className="px-4">
        <h1 className="text-3xl font-bold mb-6 text-center">Your Wishlist</h1>

        {wishlistEvents.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-3 max-w-7xl mx-auto">
            {wishlistEvents.map((event) => (
              <EventCard
                key={event.id}
                eventId={event.id}
                image={event.image}
                title={event.title}
                date={event.date}
                price={event.price}
                onBook={(id) => console.log("Book event:", id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <img
              src={HomeImage}
              alt="Event Hive"
              className="w-full max-w-2xl h-auto object-contain rounded-lg mb-6"
            />
            <p className="text-gray-500 text-lg">Your wishlist is empty</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default WishlistPage;
