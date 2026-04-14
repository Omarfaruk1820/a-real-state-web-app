import {
  FaHome,
  FaUsers,
  FaBuilding,
  FaHandshake,
  FaCheckCircle,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="bg-base-200">

      {/* 🔥 HERO */}
      <div
        className="h-[300px] flex items-center justify-center text-white text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="bg-black/60 w-full h-full flex flex-col justify-center items-center">
          <h1 className="text-4xl md:text-5xl font-bold">About DreamEstate</h1>
          <p className="mt-3 text-lg">Your Trusted Real Estate Partner</p>
        </div>
      </div>

      {/* 🏢 ABOUT */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10 items-center">

        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
          alt="about"
          className="rounded-xl shadow-xl"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">
            Helping You Find the Perfect Property
          </h2>

          <p className="text-gray-600 mb-4">
            DreamEstate is a modern platform for buying, selling, and renting
            properties across Bangladesh.
          </p>

          <div className="space-y-3">
            <p className="flex gap-2">
              <FaCheckCircle className="text-primary" />
              Verified Listings
            </p>
            <p className="flex gap-2">
              <FaCheckCircle className="text-primary" />
              Trusted Agents
            </p>
            <p className="flex gap-2">
              <FaCheckCircle className="text-primary" />
              Secure Transactions
            </p>
          </div>
        </div>
      </div>

      {/* 📊 STATS */}
      <div className="bg-base-100 py-12 text-center grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <FaHome className="text-4xl text-primary mx-auto" />
          <h3 className="text-2xl font-bold">500+</h3>
          <p>Properties</p>
        </div>
        <div>
          <FaUsers className="text-4xl text-primary mx-auto" />
          <h3 className="text-2xl font-bold">200+</h3>
          <p>Clients</p>
        </div>
        <div>
          <FaBuilding className="text-4xl text-primary mx-auto" />
          <h3 className="text-2xl font-bold">50+</h3>
          <p>Agents</p>
        </div>
        <div>
          <FaHandshake className="text-4xl text-primary mx-auto" />
          <h3 className="text-2xl font-bold">300+</h3>
          <p>Deals</p>
        </div>
      </div>

      {/* 📍 CONTACT + MAP */}
      <div className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-2 gap-10">

        {/* 🧾 CONTACT INFO */}
        <div>
          <h2 className="text-3xl font-bold mb-6">Our Office</h2>

          <div className="space-y-4">

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-primary" />
              House 54, Road 10, Sector 10, Uttara, Dhaka
            </p>

            <p className="flex items-center gap-3">
              <FaPhone className="text-primary" />
              +880123456789
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-primary" />
              info@dreamestate.com
            </p>

          </div>

          <p className="mt-6 text-gray-500">
            Visit our office for direct consultation and expert property advice.
          </p>
        </div>

        {/* 🗺️ GOOGLE MAP */}
        <div className="w-full h-[350px] rounded-xl overflow-hidden shadow-lg">

          <iframe
            title="DreamEstate Location"
            src="https://www.google.com/maps?q=House+54+Road+10+Sector+10+Uttara+Dhaka&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>

      </div>

      {/* 🚀 CTA */}
      <div className="bg-primary text-white text-center py-12">
        <h2 className="text-3xl font-bold mb-3">
          Ready to Find Your Dream Home?
        </h2>
       
       <Link to="/properties">
        <button className="btn btn-white text-primary">
          Explore Properties
        </button>
       </Link>
      </div>

    </div>
  );
};

export default About;