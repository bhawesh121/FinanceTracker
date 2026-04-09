import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";
import { User } from "lucide-react";
import { SIDE_BAR_DATA } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";

const Sidebar = ({ activeMenu }) => {
  const { user } = useContext(AppContext);
  const navigate = useNavigate();

  return (
    <div className="w-64 h-[calc(100vh-61px)] bg-white border-r border-gray-200 p-5 sticky top-[61px] z-20">

      {/* Profile Section */}
      <div className="flex flex-col items-center justify-center gap-3 mt-3 mb-7">

        {/* Avatar Icon */}
        <div
          className="w-20 h-20 flex items-center justify-center 
          bg-gradient-to-r from-purple-600 to-purple-800 
          rounded-full shadow-md hover:scale-105 transition"
        >
          <User className="w-10 h-10 text-white" />
        </div>

        {/* User Name */}
        <h5 className="text-gray-900 font-medium text-center">
          {user?.fullName || "User"}
        </h5>
      </div>

      {/* Sidebar Menu */}
      {SIDE_BAR_DATA.map((item, index) => (
        <button
          onClick={() => navigate(item.path)}
          key={`menu_${index}`}
          className={`cursor-pointer w-full flex items-center gap-4 text-[15px] py-3 px-6 rounded-lg mb-3 transition-all
          ${
            activeMenu === item.label
              ? "text-white bg-purple-800 shadow"
              : "text-gray-700 hover:bg-gray-100"
          }`}
        >
          <item.icon className="text-xl" />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;