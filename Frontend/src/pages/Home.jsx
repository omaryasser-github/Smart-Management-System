import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Logo from "../components/logo";
import IconNav from "../components/Navbar";
import SearchFilters from "../Features/SearchFilter";
import EventGrid from "../Features/EventGrid";
import HomeImage from "../assets/Home.png";

const Home = () => {
  const [filters, setFilters] = useState({
    price: "",
    location: "",
    dateTime: "",
  });
  const [backendEvents, setBackendEvents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);

      const queryParams = new URLSearchParams();
      if (filters.price) queryParams.append("price", filters.price);
      if (filters.location) queryParams.append("location", filters.location);
      if (filters.dateTime) queryParams.append("dateTime", filters.dateTime);

      const url = `/api/events${
        queryParams.toString() ? "?" + queryParams.toString() : ""
      }`;

      try {
        const response = await fetch(`http://localhost:5000${url}`);
        const eventsFromBackend = await response.json();

        const eventsWithImages = eventsFromBackend.map((be) => {
          const fe = frontendEvents.find((fe) => fe.id === be.id);
          return { ...be, image: fe?.image || "" };
        });

        setBackendEvents(eventsWithImages);
      } catch (err) {
        console.error("Failed to fetch events:", err);
        setBackendEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [filters]);

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({ ...prev, [filterName]: value }));
  };

  return (
    <div>
      <div className="flex flex-row justify-between item-left my-8 mx-12">
        <Logo />
        <IconNav />
      </div>
      <div className="flex flex-col items-center justify-center">
        <img
          src={HomeImage}
          alt="Event Hive"
          className="w-[1400px] h-full object-cover rounded-lg"
        />

        <SearchFilters
          price={filters.price}
          location={filters.location}
          dateTime={filters.dateTime}
          onPriceChange={(v) => handleFilterChange("price", v)}
          onLocationChange={(v) => handleFilterChange("location", v)}
          onDateTimeChange={(v) => handleFilterChange("dateTime", v)}
        />
      </div>

      <EventGrid />
      <Footer />
    </div>
  );
};

export default Home;
