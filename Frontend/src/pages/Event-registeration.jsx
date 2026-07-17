import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Logo from "../components/logo";
import InputField from "../components/InputField";
import Button from "../components/Button";
import { events } from "../data/EventData"; 

const EventRegistration = () => {
  const { eventId } = useParams(); 
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [seat, setSeat] = useState("");


  const event = events.find((e) => e.id === parseInt(eventId));

  const seatPlan = Array.from({ length: 8 }, (_, row) =>
    Array.from({ length: 12 }, (_, col) => {
      const id = `${row}-${col}`;
      if ((row === 0 && col < 3) || (row === 1 && col > 8))
        return { id, status: "booked" };
      if (row === 2 && col % 2 === 0) return { id, status: "booked5" };
      return { id, status: "available" };
    })
  );

  const handleConfirm = () => {
    if (!name || !email || !seat) {
      alert("Please fill all fields and select a seat!");
      return;
    }

 
    const bookingData = { name, email, seat, eventId: parseInt(eventId) };
    localStorage.setItem("currentBooking", JSON.stringify(bookingData));

    navigate(`/event/${eventId}/payment`);
  };

  const handleCancel = () => {
   
    navigate("/");
  };


  useEffect(() => {
    if (!eventId || isNaN(parseInt(eventId))) {
      navigate("/");
    }
  }, [eventId, navigate]);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <Logo />
        <Button text="Cancel" variant="secondary" onClick={handleCancel} />
      </div>

      <h2 className="text-xl font-semibold mb-4 text-center">
        {event ? `Register for: ${event.title}` : "Event Registration"}
      </h2>

      <InputField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <InputField
        label="Email"
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Seat Plan */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-3">CINEMA SEAT PLAN</h3>
        <div className="grid grid-cols-12 gap-1">
          {seatPlan.map((row, rowIndex) =>
            row.map((seat, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`w-6 h-6 flex items-center justify-center text-xs rounded cursor-pointer ${
                  seat.status === "booked"
                    ? "bg-red-500 text-white"
                    : seat.status === "booked5"
                    ? "bg-yellow-500 text-black"
                    : "bg-green-500 text-white"
                }`}
                onClick={() => setSeat(seat.id)}
              >
                {seat.status === "booked"
                  ? "X"
                  : seat.status === "booked5"
                  ? "5"
                  : ""}
              </div>
            ))
          )}
        </div>
      </div>

      <InputField
        label="Enter Your Seat"
        placeholder="e.g. 2-5"
        value={seat}
        onChange={(e) => setSeat(e.target.value)}
      />

      <div className="flex justify-end space-x-4">
        <Button text="Cancel" variant="secondary" onClick={handleCancel} />
        <Button text="Confirm" onClick={handleConfirm} />
      </div>
    </div>
  );
};

export default EventRegistration;