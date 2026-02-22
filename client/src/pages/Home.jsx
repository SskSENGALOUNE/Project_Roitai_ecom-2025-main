import React from "react";

const Home = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center px-6">
      
      <div className="max-w-3xl text-center mt-24">
        <h1 className="text-5xl font-bold text-gray-900">
          Discover Your Favorite Products
        </h1>
        <p className="text-gray-500 mt-4 text-lg">
          Shop with confidence — quality items, fast delivery, and great deals.
        </p>

        <button className="mt-8 px-10 py-3 rounded-full bg-black text-white text-lg font-semibold hover:bg-gray-900 transition">
          Start Shopping
        </button>
      </div>

      <div className="mt-20 grid md:grid-cols-3 gap-10 max-w-5xl">
        <div className="border p-8 rounded-xl hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-2">🔥 Hot Deals</h2>
          <p className="text-gray-600">Best discounts available today.</p>
        </div>

        <div className="border p-8 rounded-xl hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-2">🆕 New Arrivals</h2>
          <p className="text-gray-600">Fresh new items added weekly.</p>
        </div>

        <div className="border p-8 rounded-xl hover:shadow-xl transition">
          <h2 className="text-2xl font-semibold mb-2">💎 Premium Quality</h2>
          <p className="text-gray-600">Only top-selected products.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
