import { Outlet } from "react-router-dom";
import NavbarDashBoard from "../shared/NavbarDashBoard";
import Sidebar from "../shared/Sidebar";
import UserDashboard from "../features/dashboard/user/UserDashboard";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-base-100">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <NavbarDashBoard />

        <main className="p-4 flex-1">
          <Outlet />
        </main>
        <UserDashboard></UserDashboard>
      </div>
      
    </div>
  );
};

export default DashboardLayout;
