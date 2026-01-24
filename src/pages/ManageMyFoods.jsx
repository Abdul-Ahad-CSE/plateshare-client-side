import React, { useContext, useState } from "react";
import { Link, useLoaderData } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import Swal from "sweetalert2";

export default function ManageMyFoods() {
  const { user } = useContext(AuthContext);
  const manageAllFoods = useLoaderData();

  const current_user_all_foods =
    manageAllFoods?.filter((food) => food.donator_email === user?.email) || [];

  const [selectedFood, setSelectedFood] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);


  //Update
  const handleUpdate = (e) => {
    e.preventDefault();

    const formData = {
      food_name: e.target.foodName.value,
      food_image: e.target.foodImage.value,
      quantity: e.target.quantity.value,
      pickup_location: e.target.location.value,
      expire_date: e.target.expireDate.value,
      notes: e.target.notes.value,
      status: e.target.status.value,
      description: e.target.description.value,
    };

    //console.log(formData);

    fetch(`http://localhost:3000/foods/${selectedFood._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
       // console.log(data);

        if (data.result.matchedCount > 0) {
          toast.success("Successfully updated!");
          setIsModalOpen(false);
        } else {
          toast.error("No changes were made!");
        }
      })
      .catch((err) => {
       // console.log(err);
        toast.error("Update failed");
      });
  };

  // Delete
  const handleDelete = (foodId) => {
    //e.preventDefault();
    //console.log(foodId);

    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:3000/foods/${foodId}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        })
          .then((res) => res.json())
          .then((data) => {
            //console.log(data);

            Swal.fire({
              title: "Deleted!",
              text: "Your file has been deleted.",
              icon: "success",
            });
          })
          .catch((err) => {
            //console.log(err);
            toast.error("Delete failed");
          });
      }
    });
  };

  return (
    <>
      {/* FOOD GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {current_user_all_foods.map((allFood) => (
          <div
            key={allFood._id}
            className="flex flex-col bg-white/90 shadow-lg rounded-2xl overflow-hidden 
            border-2 border-transparent hover:border-green-500 hover:shadow-2xl transition-all duration-300"
          >
            <img
              src={allFood.food_image}
              alt={allFood.food_name}
              className="w-full h-52 object-cover"
            />

            <div className="p-4 flex flex-col gap-2">
              <h2 className="text-xl font-bold text-gray-900">
                {allFood.food_name}
              </h2>

              <p className="text-sm text-gray-700 line-clamp-3">
                {allFood.description}
              </p>

              <div className="text-sm text-gray-800">
                <p>
                  <strong>Quantity:</strong> {allFood.quantity}
                </p>
                <p>
                  <strong>Pickup:</strong> {allFood.pickup_location}
                </p>
                <p>
                  <strong>Expires:</strong> {allFood.expire_date}
                </p>
              </div>

              <p className="text-xs text-gray-600 italic">{allFood.notes}</p>

              <span className="mt-2 px-3 py-1 text-xs font-semibold rounded-full w-fit">
                {allFood.status}
              </span>

              <div className="mt-3 flex flex-col gap-2">
                <Link
                  to={`/food-card-details/${allFood._id}`}
                  className="w-full bg-green-500 text-white text-center py-2 rounded-xl font-medium hover:bg-green-600"
                >
                  View Details
                </Link>

                <button
                  onClick={() => {
                    setSelectedFood(allFood);
                    setIsModalOpen(true);
                  }}
                  className="w-full bg-blue-500 text-white py-2 rounded-xl font-medium hover:bg-blue-600"
                >
                  Update Details
                </button>

                <button
                  onClick={() => handleDelete(allFood._id)}
                  className="w-full bg-red-500 text-white py-2 rounded-xl font-medium hover:bg-red-600"
                >
                  Delete Food
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* update MODAL */}
      {isModalOpen && selectedFood && (
        <div className="fixed inset-0 bg-gray-900/50 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl w-full max-w-3xl p-6 shadow-2xl relative">
            <h2 className="text-2xl font-bold mb-6 text-center">Update Food</h2>

            <form onSubmit={handleUpdate}>
              {/* Two Column Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* LEFT SIDE */}
                <div>
                  <label className="label">Food Name</label>
                  <input
                    name="foodName"
                    defaultValue={selectedFood.food_name}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Food Image</label>
                  <input
                    name="foodImage"
                    defaultValue={selectedFood.food_image}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Quantity</label>
                  <input
                    name="quantity"
                    defaultValue={selectedFood.quantity}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Pickup Location</label>
                  <input
                    name="location"
                    defaultValue={selectedFood.pickup_location}
                    className="input input-bordered w-full"
                  />
                </div>

                {/* RIGHT SIDE */}
                <div>
                  <label className="label">Expire Date</label>
                  <input
                    name="expireDate"
                    defaultValue={selectedFood.expire_date}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Notes</label>
                  <input
                    name="notes"
                    defaultValue={selectedFood.notes}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Status</label>
                  <input
                    name="status"
                    defaultValue={selectedFood.status}
                    className="input input-bordered w-full"
                  />

                  <label className="label">Description</label>
                  <input
                    name="description"
                    defaultValue={selectedFood.description}
                    className="input input-bordered w-full"
                  />
                </div>
              </div>

             
              <div className="flex gap-4 mt-6">
                <button type="submit" className="btn btn-neutral w-1/2">
                  Update Food
                </button>

                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
