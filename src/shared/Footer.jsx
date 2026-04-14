import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaHome } from "react-icons/fa";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content pt-12">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 md:grid-cols-2 gap-10">

        {/* 🏡 Logo & About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FaHome className="text-3xl text-primary" />
            <h2 className="text-2xl font-bold">DreamEstate</h2>
          </div>
          <p className="text-sm leading-6">
            Your trusted real estate partner. Buy, sell, and rent properties with ease. 
            We provide the best deals and verified listings for your dream home.
          </p>

          {/* Social Icons */}
          <div className="flex gap-3 mt-5">
            <a className="p-2 rounded-full bg-base-300 hover:bg-primary hover:text-white transition">
              <FaFacebookF />
            </a>
            <a className="p-2 rounded-full bg-base-300 hover:bg-primary hover:text-white transition">
              <FaTwitter />
            </a>
            <a className="p-2 rounded-full bg-base-300 hover:bg-primary hover:text-white transition">
              <FaInstagram />
            </a>
            <a className="p-2 rounded-full bg-base-300 hover:bg-primary hover:text-white transition">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* 🔗 Quick Links */}
        <div>
          <h3 className="footer-title">Quick Links</h3>
          <ul className="space-y-2 mt-3">
            <li><a className="link link-hover">Home</a></li>
            <li><a className="link link-hover">Properties</a></li>
            <li><a className="link link-hover">Agents</a></li>
            <li><a className="link link-hover">About Us</a></li>
            <li><a className="link link-hover">Contact</a></li>
          </ul>
        </div>

        {/* 🏘️ Property Types */}
        <div>
          <h3 className="footer-title">Property Types</h3>
          <ul className="space-y-2 mt-3">
            <li><a className="link link-hover">Apartments</a></li>
            <li><a className="link link-hover">Villas</a></li>
            <li><a className="link link-hover">Commercial</a></li>
            <li><a className="link link-hover">Offices</a></li>
            <li><a className="link link-hover">Luxury Homes</a></li>
          </ul>
        </div>

        {/* 📞 Contact & Newsletter */}
        <div>
          <h3 className="footer-title">Contact Us</h3>

          <div className="mt-3 space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <MdLocationOn className="text-lg text-primary" />
              Dhaka, Bangladesh
            </p>
            <p className="flex items-center gap-2">
              <MdPhone className="text-lg text-primary" />
              +880 1234-567890
            </p>
            <p className="flex items-center gap-2">
              <MdEmail className="text-lg text-primary" />
              info@dreamestate.com
            </p>
          </div>

          {/* Newsletter */}
          <div className="mt-5">
            <p className="font-semibold mb-2">Subscribe Newsletter</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="input input-bordered w-full rounded-r-none"
              />
              <button className="btn btn-primary rounded-l-none">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-base-300 mt-10 py-5 text-center text-sm">
        © {new Date().getFullYear()} DreamEstate. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;