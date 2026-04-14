import { useContext, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";

import { AuthContext } from "../components/AuthProvider";
import GoogleLogin from "../components/GoogleLogin";

const Login = () => {
  const { loginUser } = useContext(AuthContext);

  const navigate = useNavigate(); // ✅ add
  const location = useLocation(); // ✅ add

  // ✅ where to go after login
  const from = location.state?.from?.pathname || "/dashboard";

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // 🔥 LOGIN
      await loginUser(formData.email, formData.password);

      toast.success("Login successful 🎉");

      // ✅ redirect BACK to previous page
      navigate(from, { replace: true });

      // reset form
      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      console.error(error);
      toast.error("Invalid email or password ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      {/* Toast */}
      <Toaster position="top-right" />

      <div className="w-full max-w-md bg-base-100 shadow-xl rounded-2xl p-8">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-2">Welcome Back</h2>

        <p className="text-center text-base-content/70 mb-6">
          Login to your DreamEstate account
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Email */}
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3 text-gray-400" />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="input input-bordered w-full pl-10"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <FaLock className="absolute left-3 top-3 text-gray-400" />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="input input-bordered w-full pl-10 pr-10"
              value={formData.password}
              onChange={handleChange}
              required
            />

            <span
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Forgot Password */}
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-primary">
              Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button className="btn btn-primary w-full">Login</button>
        </form>

        {/* Google Login */}
        <GoogleLogin />

        {/* Footer */}
        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-primary font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
