import { Link } from "react-router-dom";
import { FaHome, FaSearchLocation } from "react-icons/fa";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="text-center max-w-xl">

        {/* 🏡 Icon */}
        <div className="flex justify-center mb-6">
          <FaHome className="text-6xl text-primary" />
        </div>

        {/* 404 Text */}
        <h1 className="text-7xl font-bold text-primary mb-2">404</h1>

        {/* Message */}
        <h2 className="text-2xl font-semibold mb-4">
          Oops! Property Not Found
        </h2>

        <p className="text-base-content/70 mb-6">
          The property you're looking for doesn’t exist or has been moved.  
          Don’t worry — we have plenty of amazing listings waiting for you!
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <Link to="/" className="btn btn-primary flex items-center gap-2">
            <FaHome />
            Back to Home
          </Link>

          <Link
            to="/properties"
            className="btn btn-outline flex items-center gap-2"
          >
            <FaSearchLocation />
            Browse Properties
          </Link>

        </div>

        {/* Optional Illustration */}
        <div className="mt-10">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="Not Found"
            className="w-40 mx-auto opacity-80"
          />
        </div>

      </div>
    </div>
  );
};

export default NotFound;
