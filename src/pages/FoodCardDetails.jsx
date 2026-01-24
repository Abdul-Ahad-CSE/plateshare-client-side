import React, { useContext, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

export default function FoodCardDetails() {
  const { user } = useContext(AuthContext);
  const { _id } = useParams();
  const allFoods = useLoaderData();
  const singleFood = allFoods.find((food) => food._id === _id);

  if (!singleFood)
    return <div className="p-10 text-center text-xl">Food not found</div>;

  const {
    food_name,
    food_image,
    quantity,
    pickup_location,
    description,
    donator_email,
    donator_image,
    donator_name,
    expire_date,
    notes,
    status,
  } = singleFood;

  //State for request Modal
  const [request, setRequest] = useState(false);

  //Handle Food Request: Post request to database
  const handleRequest = (e) => {
    e.preventDefault();

    const requestFoodData = {
      name: user?.displayName,
      userEmail: user?.email,
      _Id: _id,
      photoURL: food_image,
      status: "Pending",
      whyNeedFood: e.target.reason.value,
      myContact: e.target.MyContact.value,
      myLocation: e.target.MyLocation.value,
    };
    //console.log(requestFoodData);

    fetch("http://localhost:3000/foodRequest", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestFoodData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success("Request Successfully added!");
        setRequest(false);
       // console.log(data);
      })
      .catch((err) => {
       // console.log(err);
      });
  };

  return (
    <>
      <div className="min-h-screen w-full px-4 py-10 flex justify-center bg-[radial-gradient(circle_at_30%_70%,rgba(173,216,230,0.35),transparent_60%),radial-gradient(circle_at_70%_30%,rgba(255,182,193,0.4),transparent_60%)]">
        <Toaster position="top-center" reverseOrder={false} />
        <div className="max-w-3xl w-full bg-white/60 backdrop-blur-lg shadow-xl rounded-2xl p-6 sm:p-10 border border-white/40">
          {/* Image */}
          <div className="w-full h-64 sm:h-80 rounded-xl overflow-hidden shadow-md mb-6">
            <img
              src={food_image}
              alt={food_name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title + Status */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-800 mb-2 sm:mb-0">
              {food_name}
            </h1>
            <span
              className={`px-4 py-1 rounded-full text-sm font-semibold shadow ${
                status === "Available"
                  ? "bg-green-200 text-green-700"
                  : "bg-red-200 text-red-700"
              }`}
            >
              {status}
            </span>
          </div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <div className="p-4 bg-white/50 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Quantity</p>
              <p className="font-semibold text-gray-800">{quantity}</p>
            </div>

            <div className="p-4 bg-white/50 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Pickup Location</p>
              <p className="font-semibold text-gray-800">{pickup_location}</p>
            </div>

            <div className="p-4 bg-white/50 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Expire Date</p>
              <p className="font-semibold text-gray-800">{expire_date}</p>
            </div>

            <div className="p-4 bg-white/50 rounded-lg shadow">
              <p className="text-gray-600 text-sm">Notes</p>
              <p className="font-semibold text-gray-800">{notes}</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Description
            </h2>
            <p className="text-gray-700 leading-relaxed">{description}</p>
          </div>

          {/* Donator Info */}
          <div className="flex items-center gap-4 p-4 bg-white/60 rounded-xl shadow border border-white/40">
            <img
              src={donator_image}
              alt={donator_name}
              className="w-16 h-16 rounded-full object-cover shadow"
            />
            <div>
              <p className="font-semibold text-gray-800 text-lg">
                {donator_name}
              </p>
              <p className="text-sm text-gray-600">{donator_email}</p>
            </div>
          </div>

          {/* request food */}
          <div className="mt-8 flex justify-center">
            <button
              onClick={() => setRequest(true)}
              className="px-8 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-200 active:scale-95 bg-green-500 hover:bg-green-600"
            >
              Request Food
            </button>
          </div>
        </div>
      </div>

      {/* request MODAL */}
      {request && (
        <div className="fixed inset-0 bg-gray-900/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl w-full max-w-3xl p-6 shadow-2xl relative">
            <h2 className="text-2xl font-bold mb-6 text-center">
              Request Food
            </h2>

            <form onSubmit={handleRequest}>
              {/* Two Column Grid */}
              <div className="grid grid-cols-1 gap-4">
                {/* LEFT SIDE */}
                <div>
                  <label className="label">Write Location</label>
                  <input
                    name="MyLocation"
                    className="input input-bordered w-full"
                  />

                  <label className="label">Why Need Food?</label>
                  <input
                    name="reason"
                    className="input input-bordered w-full"
                  />

                  <label className="label">Contact No.</label>
                  <input
                    name="MyContact"
                    className="input input-bordered w-full"
                  />
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <button type="submit" className="btn btn-neutral w-1/2">
                  Submit Request
                </button>

                <button
                  type="button"
                  onClick={() => setRequest(false)}
                  className="btn btn-outline w-1/2"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
