import { useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";

const Banner = () => {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Dhaka");

  const handleSearch = () => {
    console.log("Search:", search, "Location:", location);
  };

  return (
    <div
      className="relative h-[80vh] mb-20 flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c')",
      }}
    >
      {/* 🔥 Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* 🏡 CONTENT */}
      <div className="relative z-10 text-center text-white max-w-4xl px-4">

        {/* Heading */}
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          Find Your <span className="text-primary">Dream Property</span>
        </h1>

        {/* Subtext */}
        <p className="mt-4 text-gray-200">
          Buy, sell, and rent verified properties across Bangladesh with trust.
        </p>

        {/* 🔍 SEARCH (DESKTOP ONLY) */}
        <div className="mt-8 hidden md:grid md:grid-cols-3 gap-3 bg-white p-4 rounded-xl shadow-lg">

          {/* Search Input */}
          <div className="relative">
            <FaSearch className="absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search properties..."
              className="input input-bordered w-full pl-10 text-black"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Location */}
          <div className="relative">
            <FaMapMarkerAlt className="absolute left-3 top-3 text-primary" />
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="select select-bordered w-full pl-10 text-black"
            >
              <option>Dhaka</option>
              <option>Chittagong</option>
              <option>Sylhet</option>
              <option>Khulna</option>
            </select>
          </div>

          {/* Button */}
          <button
            onClick={handleSearch}
            className="btn btn-primary w-full"
          >
            Search
          </button>

        </div>

        {/* 📱 MOBILE MESSAGE */}
        <p className="mt-6 text-sm text-gray-300 md:hidden">
          Use the search from the Properties page 🔍
        </p>

        {/* Tags */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <span className="badge badge-outline text-white border-white">
            Apartment
          </span>
          <span className="badge badge-outline text-white border-white">
            Villa
          </span>
          <span className="badge badge-outline text-white border-white">
            Office
          </span>
          <span className="badge badge-outline text-white border-white">
            Commercial
          </span>
        </div>

      </div>
    </div>
  );
};

export default Banner;