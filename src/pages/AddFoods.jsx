import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

export default function AddFoods() {
  const { user } = useContext(AuthContext);

  const [formData, setFormData] = useState({
    donator_email: "",
    donator_name: "",
    donator_image: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        donator_email: user.email || "",
        donator_name: user.displayName || "",
        donator_image: user.photoURL || "",
      });
    }
  }, [user]);

  const handleSubmit = (e) => {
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
      donator_name: e.target.name.value,
      donator_email: e.target.email.value,
      donator_image: e.target.photo.value,
    };

    //console.log(formData);

    fetch("http://localhost:3000/foods", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        toast.success("Successfully added!");
        //console.log(data)
      })
      .catch((err) => {
        //console.log(err)
      });
  };

  return (
    <div className="flex justify-center p-10">
      <Toaster />
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <div className="card-body">
          <form onSubmit={handleSubmit} className="">
            {/* {user && user.email}
            {user && user.photoURL}
            {user && user.displayName} */}

            <label className="label">Name</label>
            <input
              name="name"
              type="name"
              className="input"
              value={formData.donator_name}
              readOnly
            />
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              value={formData.donator_email}
              readOnly
            />
            <label className="label">Photo</label>
            <input
              name="photo"
              type="photo"
              className="input"
              value={formData.donator_image}
              readOnly
            />

            <label className="label">Food Name</label>
            <input
              name="foodName"
              required
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Food Image</label>
            <input
              name="foodImage"
              required
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Quantity</label>
            <input
              name="quantity"
              required
              min="1"
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Pickup Location</label>
            <input
              name="location"
              required
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Expire Date</label>
            <input
              name="expireDate"
              required
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Additional Notes</label>
            <input
              name="notes"
              required
              type=""
              className="input"
              placeholder=""
            />

            <label className="label">Status</label>
            <input
              name="status"
              required
              type=""
              className="input"
              placeholder=""
              value="Available"
            />

            <label className="label">Description</label>
            <input
              name="description"
              type=""
              className="input"
              placeholder=""
              required
            />

            <button className="btn btn-neutral mt-4">Add Food</button>
          </form>
        </div>
      </div>
    </div>
  );
}
