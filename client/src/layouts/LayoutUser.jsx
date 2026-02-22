import React from "react";
import { Outlet, Link } from "react-router-dom";

const LayoutUser = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      
      {/* NAVBAR */}
      <nav className="bg-white shadow sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <Link to="/user" className="text-xl font-bold text-blue-600">
            USER PANEL
          </Link>

          {/* Menu */}
          <div className="flex gap-6 text-gray-700 font-medium">
            <Link
              to="/user"
              className="hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/history"
              className="hover:text-blue-600 transition"
            >
              History
            </Link>

            <Link
              to="/cart"
              className="hover:text-blue-600 transition"
            >
              Cart
            </Link>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <main className="max-w-6xl mx-auto w-full px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default LayoutUser;
