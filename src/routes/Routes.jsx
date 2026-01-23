import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../root/Root";
import Log from "../pages/Log";
import Reg from "../pages/Reg";
import Home from "../home/Home";
import AuthLayout from "../layouts/AuthLayout";
import MyProfile from "../pages/MyProfile";
import PrivateRoute from "../provider/PrivateRoute";
import ViewAllFoods from "../pages/ViewAllFoods";
import FoodCardDetails from "../pages/FoodCardDetails";
import AddFoods from "../pages/AddFoods";
import ManageMyFoods from "../pages/ManageMyFoods";
import AvailableFoods from "../pages/AvailableFoods";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      {
        index: true,
        path: "/",
        element: <Home></Home>,
        loader: () => fetch("http://localhost:3000/foods"),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile></MyProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "/view-all-foods",
        element: <ViewAllFoods></ViewAllFoods>,
        loader: () => fetch("http://localhost:3000/foods"),
      },
      {
        path: "/available-foods",
        element: <AvailableFoods></AvailableFoods>,
        loader: () => fetch("http://localhost:3000/foods"),
      },
      {
        path: "/food-card-details/:_id",
        element: (
          <PrivateRoute>
            <FoodCardDetails></FoodCardDetails>
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:3000/foods"),
      },
      {
        path: "/add-foods",
        element: (
          <PrivateRoute>
            <AddFoods></AddFoods>
          </PrivateRoute>
        ),
      },
      {
        path: "/manage-my-foods",

        element: (
          <PrivateRoute>
            <ManageMyFoods></ManageMyFoods>
          </PrivateRoute>
        ),
        loader: () => fetch("http://localhost:3000/foods"),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <Log></Log>,
      },
      {
        path: "/auth/register",
        element: <Reg></Reg>,
      },
    ],
  },
]);
