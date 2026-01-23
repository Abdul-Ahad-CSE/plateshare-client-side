import React from "react";
import { Link, useLoaderData } from "react-router";

export default function ViewAllFoods() {
  const allFoods = useLoaderData();

    const Avaialble_Food =
   allFoods?.filter((food) => food.status === "Available") || [];


  return (

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
    gap-6">
      {Avaialble_Food.map((allFood) => (
        <div
          key={allFood._id}
          className="flex flex-col bg-white/90 shadow-lg rounded-2xl overflow-hidden 
          border-2 border-transparent hover:border-green-500 hover:shadow-2xl transition-all duration-300"
        >
          {/* Image */}
          <img
            src={allFood.food_image}
            alt={allFood.food_name}
            className="w-full h-52 object-cover"
          />

          {/* Content */}
          <div className="p-4 flex flex-col gap-2">
            <h2 className="text-xl font-bold text-gray-900">
              {allFood.food_name}
            </h2>

            <p className="text-sm text-gray-700 line-clamp-3">
              {allFood.description}
            </p>

            <div className="text-sm text-gray-800">
              <p><strong>Quantity:</strong> {allFood.quantity}</p>
              <p><strong>Pickup:</strong> {allFood.pickup_location}</p>
              <p><strong>Expires:</strong> {allFood.expire_date}</p>
            </div>

            <p className="text-xs text-gray-600 italic">{allFood.notes}</p>

            <span className="mt-2 px-3 py-1 text-xs font-semibold rounded-full w-fit">
              {allFood.status}
            </span>

            <Link to={`/food-card-details/${allFood._id}`}
              className="mt-3 w-full bg-green-500 text-white text-center py-2 rounded-xl font-medium 
              hover:bg-green-600 active:scale-95 transition-all duration-200"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}                                                          
