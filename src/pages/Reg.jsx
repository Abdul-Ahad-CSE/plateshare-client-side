import React, { use } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

export default function Reg() {
  const { createUser, setUser, updateUser } = use(AuthContext);

  const location = useLocation();
  //console.log(location);
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault();
    //console.log(e.target);
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    //console.log({ name, photo, email, password });

    createUser(email, password)
      .then((result) => {
        const user = result.user;
        //console.log(user);
        updateUser({ displayName: name, photoURL: photo })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
            toast.success("Registration successful!");
            navigate(`${location.state? location.state : "/"}`)
          })
          .catch((error) => {
           // console.log(error);
            setUser(user);
          });
        setUser(user);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
       toast(errorMessage);
        // ..
      });
  };
  return (
    <div className="flex justify-center min-h-screen items-center">
       <Toaster position="top-center" reverseOrder={false} />
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl py-5">
        <h2 className="font-semibold text-2xl text-center">
          Register Your Account
        </h2>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Name"
              required
            />

            {/* phot Url */}
            <label className="label">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Photo URL"
              required
            />

            {/* email */}
            <label className="label">Email</label>
            <input
              name="email"
              type="email"
              className="input"
              placeholder="Email"
              required
            />

            {/* password */}
            <label className="label">Password</label>
            <input
              name="password"
              type="password"
              className="input"
              placeholder="Password"
              required
            />

            <div>
              <a className="link link-hover">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-neutral mt-4">
              Register
            </button>
            <p className="text-center pt-5">
              Already Have An Account ?{" "}
              <Link to="/auth/login" className=" font-semibold text-red-600">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
