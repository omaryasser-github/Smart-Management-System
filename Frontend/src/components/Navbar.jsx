import { Bell, Heart, Settings, LogOut, User, ClipboardList } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const IconNav = () => {
  const [open, setOpen] = useState(false);

  const basestyle = "w-6 h-6 text-gray-700 hover:text-purple-600 transition";

  return (
    <div className="flex items-center gap-6 relative">
      
      {/* Notifications */}
      <Link to="/notifications">
        <Bell className={basestyle}  strokeWidth={4} />
      </Link>

      {/* Wishlist */}
      <Link to="/wishlist">
        <Heart className={basestyle} strokeWidth={4} />
      </Link>

      {/* Settings */}
      <div className="relative">
        <button onClick={() => setOpen(!open)}>
          <Settings className=  {basestyle} strokeWidth={3.5} />
        </button>

        {/* Dropdown */}
        {open && (
          <div className="absolute right-0 mt-3 w-52 bg-white shadow-lg rounded-md py-2 z-50">
            
            <Link
              to="/profile"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <User className="w-4 h-4" />
              Profile
            </Link>

            <Link
              to="/manage-registration"
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              <ClipboardList className="w-4 h-4" />
              Manage Registration
            </Link>

            <hr className="my-1" />

            <button
              className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-100"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IconNav;
