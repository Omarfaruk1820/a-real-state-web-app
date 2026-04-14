import { useContext, useState } from "react";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";
import { AuthContext } from "./AuthProvider";

const GoogleLogin = () => {
  const { loginWithGoogle } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);

    try {
      const result = await loginWithGoogle();
      const user = result.user;

      console.log(user);

      toast.success("Login with Google successful 🎉");

      // 👉 later: redirect or save user in DB
    } catch (error) {
      console.error(error);
      toast.error("Google login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center mt-4">
      <button
        onClick={handleGoogleSignIn}
        disabled={loading}
        className="btn btn-outline w-full max-w-md flex items-center justify-center gap-2 hover:bg-base-200 transition"
      >
        <FaGoogle className="text-red-500 text-lg" />

        {loading ? "Signing in..." : "Continue with Google"}
      </button>
    </div>
  );
};

export default GoogleLogin;
