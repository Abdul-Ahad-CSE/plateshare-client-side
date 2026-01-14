import React from "react";
import { Link } from "react-router";

export default function FeaturedFoods({ FeaturedFoodData }) {
  const {
    _id,
    food_name,
    food_image,
    quantity,
    pickup_location,
    expire_date,
    notes,
    status,
    description,
  } = FeaturedFoodData;

  return (
    <div
      className="flex flex-col bg-white/90 shadow-lg rounded-2xl overflow-hidden 
  border-2 border-transparent hover:border-green-500 hover:shadow-2xl transition-all duration-300"
    >
      {/* Image */}
      <img
        src={food_image}
        alt={food_name}
        className="w-full h-52 object-cover"
      />

      {/* Content */}
      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-xl font-bold text-gray-900">{food_name}</h2>

        <p className="text-sm text-gray-700 line-clamp-3">{description}</p>

        <div className="text-sm text-gray-800">
          <p>
            <strong>Quantity:</strong> {quantity}
          </p>
          <p>
            <strong>Pickup:</strong> {pickup_location}
          </p>
          <p>
            <strong>Expires:</strong> {expire_date}
          </p>
        </div>

        <p className="text-xs text-gray-600 italic">{notes}</p>

        <span
          className={`mt-2 px-3 py-1 text-xs font-semibold rounded-full w-fit`}
        >
          {status}
        </span>

        {/* View Details Button */}
        <Link  to={`/food-card-details/${_id}`}
          className="mt-3 w-full bg-green-500 text-white text-center py-2 rounded-xl font-medium 
      hover:bg-green-600 active:scale-95 transition-all duration-200"
        >
          View Details
        </Link>
        {/* What happents when view details clicked? see explanation: 01 */}
      </div>
    </div>
  );
}


// 01: https://chatgpt.com/share/6936dbf5-8978-800c-b678-a6305a3a3e3b