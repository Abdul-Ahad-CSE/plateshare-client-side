import React, { use } from "react";
import logo from "../assets/logo.png";
import { Link } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import { HashLink } from "react-router-hash-link";

export default function Navbar() {
  const { user, logOut } = use(AuthContext);

  const handleLogout = () => {
    console.log("Logging out...");
    logOut()
      .then(() => {
        alert("YOur logged out successfully");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div
      className="
     bg-[radial-gradient(circle_at_20%_80%,rgba(255,182,153,0.3)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(255,244,214,0.5)_0%,transparent_50%),radial-gradient(circle_at_40%_40%,rgba(255,182,153,0.1)_0%,transparent_50%)]
   "
    >
      <div className="navbar  py-0">
        {" "}
        {/* <- bg*/}
        {/* ------------------- NAV START ------------------- */}
        <div className="navbar-start">
          {/* MOBILE DROPDOWN */}
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-42 p-2 shadow font-medium"
            >
              <Link to="/">
                <li>
                  <a className="hover:text-[#6B8E63]">Home</a>
                </li>
              </Link>
              <Link to="/available-foods">
                <li>
                  <a className="hover:text-[#6B8E63]">Available Foods</a>
                </li>
              </Link>
              <Link to="/add-foods">
                <li>
                  <a className="hover:text-[#6B8E63]">Add Foods</a>
                </li>
              </Link>
              <Link to="/manage-my-foods">
                <li>
                  <a className="hover:text-[#6B8E63]">Manage My Foods</a>
                </li>
              </Link>
              <Link to="/">
                <li>
                  <a className="hover:text-[#6B8E63]">My Food Request</a>
                </li>
              </Link>
              <Link to="/my-profile">
                <li>
                  <a className="hover:text-[#6B8E63]">My Profile</a>
                </li>
              </Link>
              <HashLink smooth to="/#process">
                <li className="hover:text-[#6B8E63] cursor-pointer">Process</li>
              </HashLink>

              {/* Mission Link */}
              <HashLink smooth to="/#mission">
                <li className="hover:text-[#6B8E63] cursor-pointer">Mission</li>
              </HashLink>

              {/* LOGOUT for MOBILE */}
              {user && (
                <li className="mt-2 border-t pt-2">
                  <button
                    onClick={handleLogout}
                    className="text-red-600 hover:text-[#6B8E63] transition-colors"
                  >
                    Logout
                  </button>
                </li>
              )}
            </ul>
          </div>

          <img className="w-40 h-20" src={logo} alt="" />
          {user && user.email}
        </div>
        {/* ------------------- NAV CENTER ------------------- */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-4 gap-2 z-10 text-sm font-medium">
            <Link to="/">
              <li>
                <a className="hover:text-[#6B8E63]">Home</a>
              </li>
            </Link>
            <Link to="/available-foods">
              <li>
                <a className="hover:text-[#6B8E63]">Available Foods</a>
              </li>
            </Link>
            <Link to="/">
              <li>
                <a className="hover:text-[#6B8E63]">Process</a>
              </li>
            </Link>
            <Link to="/">
              <li>
                <a className="hover:text-[#6B8E63]">Mission</a>
              </li>
            </Link>
          </ul>
        </div>
        {/* ------------------- NAV END ------------------- */}
        <div className="navbar-end">
          {/* PROFILE SECTION */}
          {user ? (
            <>
              {/* Profile image visible on ALL sizes */}
              <div className="avatar lg:hidden">
                <div className="w-10 rounded-full mr-10">
                  <img className="" alt="profile" src={user.photoURL} />
                </div>
              </div>

              {/* DROPDOWN ONLY ON LARGE SCREENS */}
              <div className="dropdown dropdown-end hidden lg:block">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar mr-10"
                >
                  <div className="w-10 rounded-full">
                    <img alt="profile" src={user.photoURL} />
                  </div>
                </div>

                <ul
                  tabIndex={0}
                  className="dropdown-content menu p-3 shadow bg-white rounded-xl w-48 z-[50]"
                >
                  <li>
                    <Link to="/add-foods" className="hover:text-[#6B8E63]">
                      Add Food
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/manage-my-foods"
                      className="hover:text-[#6B8E63]"
                    >
                      Manage My Foods
                    </Link>
                  </li>
                  <li>
                    <Link to="/my-requests" className="hover:text-[#6B8E63]">
                      My Food Requests
                    </Link>
                  </li>
                  <li>
                    <Link to="/my-profile" className="hover:text-[#6B8E63]">
                      My Profile
                    </Link>
                  </li>
                  <div className="border-t my-2"></div>
                  <li>
                    <button
                      onClick={handleLogout}
                      className="text-red-600 hover:text-[#6B8E63] transition-colors"
                    >
                      Logout
                    </button>
                  </li>
                </ul>
              </div>
            </>
          ) : (
            <>
              <div className="avatar mr-4">
                <div className="w-10 rounded-full">
                  <img
                    className=""
                    alt="profile"
                    src="https://img.icons8.com/?size=100&id=7819&format=png"
                  />
                </div>
              </div>

              <Link
                to="/auth/login"
                className="btn w-24 lg:w-44 bg-[linear-gradient(135deg,#CF723F,#D98E63,#A6A971,#7E9A67,#6B8E63)]
           hover:bg-[linear-gradient(135deg,#d98357,#e5a97b,#b6b880,#8fa976,#7aa173)]
           btn-sm sm:btn-lg transform transition-transform duration-300 hover:scale-105"
              >
                Login
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
