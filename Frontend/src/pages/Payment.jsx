import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../components/logo";
import InputField from "../components/InputField";
import Button from "../components/Button";

const PaymentConfirmation = () => {
  const navigate = useNavigate();
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [bookingData, setBookingData] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("currentBooking");
    if (!saved) {
      navigate("/");
      return;
    }
    setBookingData(JSON.parse(saved));
  }, [navigate]);

  const handleConfirm = async () => {
    if (!cardNumber || !expiry || !cvc || !postalCode) {
      alert("Please fill all payment details!");
      return;
    }

    if (!bookingData) {
      alert("No booking data found!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...bookingData,
          payment: { cardNumber, expiry, cvc, postalCode },
        }),
      });

      const result = await response.json();

      if (result.success) {
        console.log("✅ Booking & Payment Success:", result.booking);
        alert("🎉 Your booking is confirmed! Check your email.");
        localStorage.removeItem("currentBooking");
        navigate("/");
      } else {
        console.error("❌ Booking failed:", result.error);
        alert("Error: " + result.error);
      }
    } catch (err) {
      console.error("Network error:", err);
      alert("Failed to connect to server");
    }
  };

  const handleCancel = () => {
    localStorage.removeItem("currentBooking");
    navigate("/");
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <Logo />
        <Button text="Cancel" variant="secondary" onClick={handleCancel} />
      </div>

      <h2 className="text-3xl font-semibold mb-4 text-center">
        Payment Confirmation
      </h2>

      <div className="max-w-2xl mx-auto w-full bg-white p-6 rounded-lg">
        <InputField
          label="Card number"
          placeholder="1234 1234 1234 1234"
          value={cardNumber}
          onChange={(e) => setCardNumber(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-4 mb-5">
          <InputField
            label="Expiry"
            placeholder="MM / YY"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
          />
          <InputField
            label="CVC"
            placeholder="CVC"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
        </div>

        <InputField
          label="Postal code"
          placeholder="90210"
          value={postalCode}
          onChange={(e) => setPostalCode(e.target.value)}
        />

        <div className="flex justify-end space-x-4">
          <Button text="Cancel" variant="secondary" onClick={handleCancel} />
          <Button text="Confirm Payment" onClick={handleConfirm} />
        </div>
      </div>
    </div>
  );
};

export default PaymentConfirmation;
