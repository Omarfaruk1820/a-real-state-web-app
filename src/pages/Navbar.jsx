import { useState, useEffect, useContext } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaHome,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaHeart,
  FaBell,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import { AuthContext } from "../features/auth/components/AuthProvider";

const Navbar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [dark, setDark] = useState(false);

  const handleClose = () => setIsOpen(false);

  // 🌙 Dark mode
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setDark(true);
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [dark]);

  // 🚀 Logout
  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logout successful 👋");
      setIsOpen(false);
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed ❌");
    }
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-primary font-semibold border-b-2 border-primary pb-1"
      : "hover:text-primary transition";

  const mobileNavLinkClass = ({ isActive }) =>
    isActive
      ? "block text-primary font-semibold bg-base-200 px-3 py-2 rounded"
      : "block hover:bg-base-200 px-3 py-2 rounded";

  return (
    <nav className="bg-base-100 shadow-md sticky top-0 z-50">

      {/* HEADER */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <FaHome className="text-2xl text-primary" />
          <span className="text-xl font-bold">DreamEstate</span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 font-medium">
          <li><NavLink to="/" className={navLinkClass}>Home</NavLink></li>
          <li><NavLink to="/properties" className={navLinkClass}>Properties</NavLink></li>

          {user && (
            <li>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            </li>
          )}

          <li><NavLink to="/about" className={navLinkClass}>About</NavLink></li>
          <li><NavLink to="/agents" className={navLinkClass}>Contact</NavLink></li>
        </ul>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center gap-3">

          <button className="btn btn-ghost btn-circle">
            <FaHeart />
          </button>

          <button className="btn btn-ghost btn-circle">
            <FaBell />
          </button>

          {/* 🌙 Dark Mode (DESKTOP) */}
          <button
            onClick={() => setDark(!dark)}
            className="btn btn-ghost btn-circle"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <FaUserCircle className="text-2xl text-primary" />
              <span className="text-sm">{user.email}</span>
              <button
                onClick={handleLogout}
                className="btn btn-outline btn-sm"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* MOBILE RIGHT SIDE (✔ DARK BUTTON HERE) */}
        <div className="lg:hidden flex items-center gap-2">

          {/* 🌙 Dark Mode (MOBILE FIX) */}
          <button
            onClick={() => setDark(!dark)}
            className="btn btn-ghost btn-circle"
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          {/* Menu Toggle */}
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden bg-base-100 px-6 pb-5">

          <ul className="space-y-2">

            <li><NavLink to="/" onClick={handleClose} className={mobileNavLinkClass}>Home</NavLink></li>
            <li><NavLink to="/properties" onClick={handleClose} className={mobileNavLinkClass}>Properties</NavLink></li>

            {user && (
              <li>
                <NavLink to="/dashboard" onClick={handleClose} className={mobileNavLinkClass}>
                  Dashboard
                </NavLink>
              </li>
            )}

            <li><NavLink to="/about" onClick={handleClose} className={mobileNavLinkClass}>About</NavLink></li>
            <li><NavLink to="/contact" onClick={handleClose} className={mobileNavLinkClass}>Contact</NavLink></li>

          </ul>

          {/* AUTH MOBILE */}
          <div className="mt-4 flex flex-col gap-2">

            {/* 🌙 Dark Mode (MOBILE ALSO INSIDE MENU) */}
            <button
              onClick={() => setDark(!dark)}
              className="btn btn-outline w-full flex items-center justify-center gap-2"
            >
              {dark ? <FaSun /> : <FaMoon />}
              Toggle Theme
            </button>

            {!user ? (
              <>
                <Link to="/login" onClick={handleClose} className="btn btn-outline w-full">
                  Login
                </Link>
                <Link to="/register" onClick={handleClose} className="btn btn-primary w-full">
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="text-center text-sm mb-2">
                  {user.email}
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-outline w-full"
                >
                  Logout
                </button>
              </>
            )}

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;