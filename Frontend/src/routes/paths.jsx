// routes/index.js
import { createBrowserRouter } from "react-router-dom";
import App from "../App";

// الصفحات
import Home from "../pages/Home";
import LoginPage from "../pages/Login";
import Signup from "../pages/Signup";
import NotificationPage from "../pages/Notification";
import WishlistPage from "../pages/Wishlist";
import EventRegistration from "../pages/Event-registeration";
import PaymentConfirmation from "../pages/Payment";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "signup",
        element: <Signup />,
      },

   
      {
        path: "notifications",
        element: <NotificationPage />,
      },
      {
        path: "wishlist",
        element: <WishlistPage/>,
      },
      
      {
        path: "event-registration/:eventId",
        element: <EventRegistration />,
      },
      {
        path: "event/:eventId/payment",
        element: <PaymentConfirmation />,
      },
    ],
  },
]);

export default routes;