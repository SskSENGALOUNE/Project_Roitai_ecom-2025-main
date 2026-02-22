import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Dashboard Overview
      </h1>

      {/* Top Stats */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        {/* Card 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition">
          <h2 className="text-gray-500 text-sm">Total Users</h2>
          <p className="text-3xl font-bold mt-2">1,245</p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition">
          <h2 className="text-gray-500 text-sm">Total Orders</h2>
          <p className="text-3xl font-bold mt-2">487</p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border hover:shadow-xl transition">
          <h2 className="text-gray-500 text-sm">Revenue</h2>
          <p className="text-3xl font-bold mt-2">$14,560</p>
        </div>
      </div>

      {/* Charts + Recent Orders */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Simple Chart Mockup */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6 border">
          <h2 className="text-xl font-semibold mb-4">Sales Overview</h2>
          <div className="h-48 bg-gray-200 rounded-xl flex items-center justify-center">
            <p className="text-gray-500">[Chart Placeholder]</p>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>

          <ul className="space-y-3">
            <li className="flex justify-between">
              <span>Order #1023</span>
              <span className="text-green-600">Completed</span>
            </li>
            <li className="flex justify-between">
              <span>Order #1022</span>
              <span className="text-yellow-500">Pending</span>
            </li>
            <li className="flex justify-between">
              <span>Order #1021</span>
              <span className="text-red-500">Cancelled</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
