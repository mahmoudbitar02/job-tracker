import Login from "@/Pages/Login/Login";
import DashBoard from "@/Pages/dashBoard/DashBoard";
import Logout from "@/Pages/Logout/Logout";
import ProtectedRoute from "@/Pages/protectedRoute/ProtectedRoute";
import Root from "@/Pages/root/Root";
import { createBrowserRouter } from "react-router-dom";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "logout",
            element: <Logout />,
          },

          {
            path: "dashboard",
            element: <DashBoard />,
          },
        ],
      },
    ],
  },
]);
