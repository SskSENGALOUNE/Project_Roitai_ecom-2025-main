import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Settings,
  Layers,
  ShoppingBasket,
  LogOut,
  Box,
} from "lucide-react";

const SidebarAdmin = () => {
  // eslint-disable-next-line no-unused-vars
  const SidebarLink = ({ to, icon: IconEl, label, end = false }) => {
    return (
      <NavLink
        to={to}
        end={end}
        className={({ isActive }) =>
          `group flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all duration-300 ease-in-out
              ${
                isActive
                  ? "bg-gray-800 text-white border-l-4 border-gray-400 shadow-md shadow-gray-900/50"
                  : "text-gray-400 hover:bg-gray-800 hover:text-gray-100 hover:translate-x-2"
              }`
        }
      >
        <IconEl
          size={20}
          className="group-hover:scale-110 transition-transform duration-300"
        />

        <span className="font-medium tracking-wide">{label}</span>
      </NavLink>
    );
  };

  return (
    <div className="bg-gray-950 w-64 text-gray-100 flex flex-col h-screen border-r border-gray-800 shadow-2xl">
      {/* Header */}
      <div className="h-24 flex flex-col items-center justify-center border-b border-gray-800 bg-gray-900/50">
        <div className="flex items-center gap-2 text-2xl font-bold tracking-wider text-gray-100">
          <Box className="text-gray-400" size={28} />
          <span>Admin</span>
        </div>
        <span className="text-xs text-gray-500 uppercase tracking-[0.2em] mt-1">
          Control Panel
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-6 space-y-2 overflow-y-auto">
        <SidebarLink to="/admin" icon={LayoutDashboard} label="Dashboard" end />

        <SidebarLink to="/admin/manage" icon={Settings} label="Manage" />

        <SidebarLink to="/admin/category" icon={Layers} label="Category" />

        <SidebarLink
          to="/admin/product"
          icon={ShoppingBasket}
          label="Product"
        />
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-800 bg-gray-900/30">
        <NavLink
          to="/logout"
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-300 group"
        >
          <LogOut
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="font-medium">Logout</span>
        </NavLink>
      </div>
    </div>
  );
};

export default SidebarAdmin;
