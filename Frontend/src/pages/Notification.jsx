import { useState, useEffect } from "react";
import Logo from "../components/logo";
import IconNav from "../components/Navbar";
import Footer from "../components/Footer";

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {ي
      try {
        const res = await fetch('http://localhost:5000/api/notifications');
        const data = await res.json();
        setNotifications(data.notifications);
      } catch (err) {
        console.error('Failed to fetch notifications');
      }
    };

    fetchNotifications();
  }, []);

  const handleFeedback = (notificationId) => {
    const rating = prompt("Rate this event (1-5):");
    const feedback = prompt("Leave a comment (optional):");

    if (rating && !isNaN(rating) && rating >= 1 && rating <= 5) {
      fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: 1, 
          rating: parseInt(rating),
          feedback: feedback || "",
          userId: "guest_123"
        })
      }).then(res => {
        if (res.ok) {
          alert("✅ Your review has been saved!");
        } else {
          alert("❌ Failed to save review");
        }
      });
    } else {
      alert("Please enter a valid rating (1-5)");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="flex flex-row justify-between items-center my-8 mx-12">
        <Logo />
        <IconNav />
      </div>

      <div className="px-4">
        <h1 className="text-3xl font-bold mb-6 text-center">Notifications</h1>

        {notifications.length > 0 ? (
          <div className="space-y-4 max-w-7xl mx-auto">
            {notifications.map((notif) => (
              <div key={notif.id} className={`p-4 rounded-lg border ${notif.type === 'success' ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-white'}`}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                    
                    {notif.type === 'success' ? '✅' : '📢'}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{notif.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(notif.timestamp).toLocaleString()}</p>
                  </div>
                  <button
                    onClick={() => handleFeedback(notif.id)}
                    className="px-3 py-1 text-sm bg-purple-100 text-purple-700 rounded-md hover:bg-purple-200 transition"
                  >
                    Send Feedback
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No notifications yet</p>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default NotificationPage;