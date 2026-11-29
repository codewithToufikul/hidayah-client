import { createBrowserRouter } from "react-router-dom";
import Home from "./Home/Home";
import Login from "./Login/Login";
import Register from "./Register/Register";
import Maintenance from "./Maintenance/Maintenance";

// 🔴 SET TO true TO TEMPORARILY SUSPEND THE WEBSITE.
// 🟢 SET TO false TO RESTORE THE FULL WEBSITE INSTANTLY.
export const IS_MAINTENANCE_MODE = true;

export const router = createBrowserRouter(
  IS_MAINTENANCE_MODE
    ? [
        {
          path: "*",
          element: <Maintenance />,
        },
      ]
    : [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/register",
          element: <Register />,
        },
      ]
);
