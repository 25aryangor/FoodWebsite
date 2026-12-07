import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import logo from "./assets/logo.png"
export default function Footer() {
  return (
    <div>
    <footer className="bg-[#fde9e7] pt-10 md:pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
 
        {/* LOGO + DESCRIPTION */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-lg">
              <img
                        src={logo}
                        alt="FoodApp Logo"
                        className="h-10 w-auto"
                      />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Fresh Bites</h2>
          </div>
 
          <p className="text-gray-600 leading-relaxed text-sm">
            Welcome to Fresh Bites, your ultimate destination for delicious and
            fresh online food ordering!
          </p>
        </div>
 
        {/* DELIVERY TIME */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Delivery Time</h3>
 
          <p className="font-medium text-gray-800">Monday - Friday</p>
          <p className="text-sm text-gray-600 mb-4">
            10:00am - 11:00pm
          </p>
 
          <p className="font-medium text-gray-800">Saturday - Sunday</p>
          <p className="text-sm text-gray-600">
            Full Day
          </p>
        </div>
 
        {/* CONTACT */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
 
          <p className="text-sm text-gray-700 mb-2">
            <span className="font-medium">Location:</span> Sola, Ahmedabad
          </p>
 
          <p className="text-sm text-gray-700 mb-2">
            <span className="font-medium">Phone:</span> 8511755852
          </p>
 
        </div>
 
        {/* NEWSLETTER */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-600 mb-4">
            Subscribe our newsletter
          </p>
 
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 w-full min-w-0 border border-gray-300 rounded-l-md focus:outline-none"
            />
            <button className="bg-red-600 px-4 flex items-center justify-center rounded-r-md text-white hover:bg-red-700 transition">
              <FiSend />
            </button>
          </div>
        </div>
 
      </div>
 
      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-8 md:mt-10 flex flex-col md:flex-row justify-between items-center gap-4">
 
        <p className="text-sm text-red-600 text-center md:text-left">
          Copyright - 2024, website made by Divy Doshi. All Rights Reserved.
        </p>
 
        <div className="flex flex-wrap items-center justify-center gap-4">
          <span className="text-sm font-medium">Follow:</span>
 
          <a className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
            <FaFacebookF />
          </a>
 
          <a className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
            <FaInstagram />
          </a>
 
          <a className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
            <FaYoutube />
          </a>
 
          <a className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white">
            <FaLinkedinIn />
          </a>
        </div>
 
      </div>
    </footer>
    </div>
  );
}
 
 