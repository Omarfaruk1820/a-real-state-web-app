import { createBrowserRouter, Navigate } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Pages
import NotFound from "../pages/NotFound";
import Home from "../pages/Home";

// Auth Pages
import Register from "../features/auth/pages/Register";
import Login from "../features/auth/pages/Login";

// Dashboard Pages
import AdminDashboard from "../features/dashboard/admin/AdminDashboard";
import AgentDashboard from "../features/dashboard/agent/AgentDashboard";
import UserDashboard from "../features/dashboard/user/UserDashboard";

// Auth حماية
import PrivateRoute from "./PrivateRoute";
import PropertyDetails from "../property/PropertyDetails";
import Agent from "../features/dashboard/agent/Agent";
import Properties from "../property/Properties";
import About from "../pages/About";

const router = createBrowserRouter([
  // 🌐 MAIN WEBSITE
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/properties",
        element: <Properties />,
      },
      {
        path: "/property/:id",
        element: <PropertyDetails />,
      },
      {
        path: "/agents",
        element: <Agent></Agent>,
      },
      {
        path: "/about",
        element: <About></About>,
      },

      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // 🔐 DASHBOARD (PROTECTED)
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      // ✅ DEFAULT REDIRECT
      {
        index: true,
        element: <Navigate to="admin" replace />,
      },

      // ✅ ROLE ROUTES
      {
        path: "admin",
        element: <AdminDashboard />,
      },
      {
        path: "agent",
        element: <AgentDashboard />,
      },
      {
        path: "user",
        element: <UserDashboard />,
      },
      {
        path: "UserDashboard",
        element: <UserDashboard></UserDashboard>,
      },
    ],
  },
]);

export default router;
