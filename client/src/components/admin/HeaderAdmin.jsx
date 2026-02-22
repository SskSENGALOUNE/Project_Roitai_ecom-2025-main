import React from "react";
import { Bell, Search, Menu } from "lucide-react";

const HeaderAdmin = () => {
  return (
    <header className="bg-white h-16 px-6 flex items-center justify-between border-b border-gray-200 shadow-sm sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-lg hover:bg-gray-100 transition">
          <Menu size={22} className="text-gray-600" />
        </button>

        <h1 className="text-xl font-semibold text-gray-700 tracking-wide">
          Admin Dashboard
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="bg-gray-100 px-4 pr-10 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 transition"
          />
          <Search
            size={18}
            className="absolute right-3 top-2.5 text-gray-500"
          />
        </div>

        {/* Notification */}
        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5">
            3
          </span>
        </button>

        {/* Avatar */}
        <div className="flex items-center gap-3">
          <span className="text-gray-700 font-medium">Admin</span>
          <img
            src="https://i.pravatar.cc/40"
            className="w-9 h-9 rounded-full border border-gray-300 shadow-sm"
            alt="avatar"
          />
        </div>
      </div>
    </header>
  );
};

export default HeaderAdmin;
