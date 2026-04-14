// DashboardRedirect.jsx
import { Navigate } from "react-router-dom";

const DashboardRedirect = ({ user }) => {
  if (!user) return <Navigate to="/login" replace />;

  if (user.role === "admin") return <Navigate to="admin" replace />;
  if (user.role === "agent") return <Navigate to="agent" replace />;
  return <Navigate to="user" replace />;
};

export default DashboardRedirect;