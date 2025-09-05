import React from "react";
import { shoppingItems } from "../data/shopping";

const availabilityColors = {
  "In Stock": "bg-green-100 text-green-800",
  "Out of Stock": "bg-red-100 text-red-800",
};

const categoryColors: { [key: string]: string } = {
  Food: "bg-yellow-100 text-yellow-800",
  Dairy: "bg-blue-100 text-blue-800",
  Vegetables: "bg-green-100 text-green-800",
  "Personal Care": "bg-pink-100 text-pink-800",
  Cleaning: "bg-purple-100 text-purple-800",
};

const ShoppingPage: React.FC = () => {
  if (shoppingItems.length === 0)
    return <p className="text-center mt-10">No items found.</p>;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-900">Shopping</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {shoppingItems.map((item) => (
          <div
            key={item.id}
            className={`${
              item.availability === "In Stock" ? "bg-green-50" : "bg-red-50"
            } p-5 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 cursor-pointer`}
          >
            <h2 className="text-xl font-semibold text-gray-900">{item.name}</h2>

            
            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full font-medium text-sm ${
                categoryColors[item.category] || "bg-gray-100 text-gray-800"
              }`}
            >
              {item.category}
            </span>

            <p className="text-gray-600 mt-3">Location: {item.location}</p>

            <p className="mt-2 text-lg font-bold text-blue-600">Rs. {item.price * 100}</p>

            
            <span
              className={`mt-3 inline-block px-3 py-1 rounded-full font-medium text-sm ${
                availabilityColors[item.availability]
              }`}
            >
              {item.availability}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShoppingPage;
