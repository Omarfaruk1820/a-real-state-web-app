import { useState } from "react";
import {
  FaPhone,
  FaEnvelope,
  FaSearch,
  FaStar,
} from "react-icons/fa";

const Agent = () => {
  // 🧾 Dummy Agent Data
  const agentsData = [
    {
      id: 1,
      name: "Omar Faruk",
      role: "Senior Property Consultant",
      location: "Dhaka",
      experience: "5 Years",
      rating: 4.8,
      phone: "+880123456789",
      email: "omar@example.com",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      specialization: "Apartments, Commercial",
    },
    {
      id: 2,
      name: "Nusrat Jahan",
      role: "Real Estate Agent",
      location: "Chittagong",
      experience: "3 Years",
      rating: 4.5,
      phone: "+880987654321",
      email: "nusrat@example.com",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      specialization: "Villas, Houses",
    },
    {
      id: 3,
      name: "Rakib Hasan",
      role: "Property Advisor",
      location: "Sylhet",
      experience: "4 Years",
      rating: 4.7,
      phone: "+880192837465",
      email: "rakib@example.com",
      image: "https://randomuser.me/api/portraits/men/50.jpg",
      specialization: "Land, Commercial",
    },
    {
      id: 4,
      name: "Fatema Akter",
      role: "Senior Agent",
      location: "Dhaka",
      experience: "6 Years",
      rating: 4.9,
      phone: "+880112233445",
      email: "fatema@example.com",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      specialization: "Luxury Apartments",
    },
  ];

  const [search, setSearch] = useState("");

  // 🔍 Filter
  const filteredAgents = agentsData.filter((agent) =>
    agent.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-base-200 min-h-screen">

      {/* 🔥 HERO */}
      <div
        className="h-[280px] flex items-center justify-center text-white text-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1560518883-ce09059eeffa)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/50 w-full h-full flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Meet Our Professional Agents
          </h1>
          <p className="mt-3 text-lg">
            Trusted experts to help you find the perfect property
          </p>
        </div>
      </div>

      {/* 🔍 SEARCH */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-base-100 p-4 rounded-xl shadow-md flex items-center gap-3">
          <FaSearch className="text-gray-400" />
          <input
            type="text"
            placeholder="Search agents..."
            className="w-full outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 👨‍💼 AGENT GRID */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

          {filteredAgents.map((agent) => (
            <div
              key={agent.id}
              className="card bg-base-100 shadow-lg hover:shadow-2xl transition"
            >

              {/* Image */}
              <figure className="pt-6">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-primary"
                />
              </figure>

              {/* Content */}
              <div className="card-body items-center text-center">

                <h2 className="card-title">{agent.name}</h2>

                <p className="text-sm text-gray-500">
                  {agent.role}
                </p>

                <p className="text-sm">
                  📍 {agent.location}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-1 text-yellow-500">
                  <FaStar />
                  <span>{agent.rating}</span>
                </div>

                {/* Experience */}
                <p className="text-sm text-gray-500">
                  Experience: {agent.experience}
                </p>

                {/* Specialization */}
                <p className="text-xs text-gray-400">
                  {agent.specialization}
                </p>

                {/* Buttons */}
                <div className="flex gap-2 mt-4 w-full">

                  <a
                    href={`tel:${agent.phone}`}
                    className="btn btn-primary btn-sm flex-1 flex items-center justify-center gap-1"
                  >
                    <FaPhone /> Call
                  </a>

                  <a
                    href={`mailto:${agent.email}`}
                    className="btn btn-outline btn-sm flex-1 flex items-center justify-center gap-1"
                  >
                    <FaEnvelope /> Email
                  </a>

                </div>

              </div>

            </div>
          ))}

        </div>

        {/* ❌ Empty */}
        {filteredAgents.length === 0 && (
          <p className="text-center mt-10 text-gray-500">
            No agents found 😢
          </p>
        )}
      </div>
    </div>
  );
};

export default Agent;