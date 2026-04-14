import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../features/auth/components/AuthProvider";
import { menu } from "../utils/menuConfig";

const Sidebar = () => {
  // ✅ GET USER FROM CONTEXT (NOT REDUX)
  const { user } = useContext(AuthContext);

  const role = user?.role?.toLowerCase() || "admin";
  const menuItems = menu[role] || [];

  return (
    <div className="w-64 min-h-screen bg-base-200 p-4 hidden lg:block">
      <h2 className="text-xl font-bold mb-6">
        Dashboard ({role})
      </h2>

      <ul className="space-y-2">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg transition ${
                  isActive ? "bg-primary text-white" : "hover:bg-base-300"
                }`
              }
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;