import React from 'react'
import logo from '../assets/images/swiggy_logo.png'
import { IoIosArrowDown } from "react-icons/io";
import { FaLinkedin, FaInstagramSquare, FaFacebookSquare, FaPinterest, FaTwitterSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">

        {/* Logo */}
        <div>
          <img
            src={logo}
            alt="Swiggy logo"
            className="w-40 filter brightness-0 "
          />
          <p>© 2025 Swiggy Limited</p>
        </div>

        {/* Company */}
        <div>
          <h1 className="text-gray-600 font-bold text-xl mb-4">Company</h1>
          <ul className="text-gray-500 space-y-2 cursor-pointer">
            <li>About Us</li>
            <li>Swiggy Corporate</li>
            <li>Careers</li>
            <li>Team</li>
            <li>Swiggy One</li>
            <li>Swiggy Dineout</li>
            <li>Minis</li>
            <li>Pyng</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h1 className="text-gray-600 font-bold text-xl mb-4">Contact Us</h1>
          <ul className="text-gray-500 space-y-2 cursor-pointer">
            <li>Help & Support</li>
            <li>Partner with us</li>
            <li>Ride with us</li>
          </ul>
          <h1 className="text-gray-600 font-bold text-xl mt-6 mb-3">
            Legal
          </h1>
          <ul className="text-gray-500 space-y-2 cursor-pointer">
            <li>Terms & Condition</li>
            <li>Cookie Policy</li>
            <li> Privacy Policy</li>
            </ul>

          
        </div>

        {/* Cities */}
        <div>
          <h1 className="text-gray-600 font-bold text-xl mb-4">Available In</h1>
          <ul className="text-gray-500 space-y-2 cursor-pointer">
            <li>Bangalore</li>
            <li>Gurgaon</li>
            <li>Hyderabad</li>
            <li>Delhi</li>
            <li>Mumbai</li>
          </ul>
          <button className="border px-3 py-1 rounded-xl mt-4 text-gray-600 flex items-center gap-1 cursor-pointer">
            685 cities <IoIosArrowDown />
          </button>

        </div>

        {/* Life + Social */}
        <div>
          <h1 className="text-gray-600 font-bold text-xl mb-4">Life at Swiggy</h1>
          <ul className="text-gray-500 space-y-2 cursor-pointer">
            <li>Explore with Swiggy</li>
            <li>Swiggy News</li>
            <li>Snackables</li>
          </ul>

          <h1 className="text-gray-600 font-bold text-xl mt-6 mb-3">
            Social Links
          </h1>
          <div className="flex gap-4 text-xl text-gray-600 cursor-pointer">
            <FaLinkedin />
            <FaInstagramSquare />
            <FaFacebookSquare />
            <FaPinterest />
            <FaTwitterSquare />
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer
