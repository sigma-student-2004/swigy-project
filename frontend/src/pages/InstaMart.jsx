import React from "react";
import { SiSwiggy } from "react-icons/si";
import { CiSearch } from "react-icons/ci";
import { PiShoppingCartBold } from "react-icons/pi";
import { IoIosArrowDown } from "react-icons/io";
import { FaRegUserCircle } from "react-icons/fa";
import image from "../assets/images/image1.png";
import image2 from "../assets/images/image2.png";
import Footer from "../component/Footer";

const InstaMart = () => {
  return (
    <div className="w-full overflow-x-hidden">
      
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 lg:px-32 xl:px-48 py-4">
          
          {/* LOGO */}
          <div className="flex items-center gap-2 cursor-pointer">
            <SiSwiggy className="text-orange-600 text-3xl md:text-4xl" />
            <span className="text-xl md:text-2xl font-bold text-blue-800">
              Instamart
            </span>
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8 font-medium">
            
            <div className="flex items-center gap-1 cursor-pointer hover:text-orange-500 transition">
              <span className="text-sm">12 Mins Delivery</span>
              <IoIosArrowDown />
            </div>

            <div className="relative">
              <input
                type="text"
                placeholder='Search for "Cakes"'
                className="w-72 bg-gray-100 rounded-full pl-12 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
            </div>

            <div className="flex items-center gap-2 cursor-pointer hover:text-orange-500 transition">
              <FaRegUserCircle className="text-xl" />
              <span>Sign In</span>
            </div>

            <button className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition">
              <PiShoppingCartBold />
              My Cart
            </button>
          </div>

          {/* MOBILE ICONS */}
          <div className="flex md:hidden items-center gap-4">
            <FaRegUserCircle className="text-2xl cursor-pointer" />
            <PiShoppingCartBold className="text-2xl cursor-pointer" />
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="md:hidden px-4 pb-3">
          <div className="relative">
            <input
              type="text"
              placeholder='Search for "Cakes"'
              className="w-full bg-gray-100 rounded-full pl-12 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <CiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
          </div>
        </div>
      </nav>

      {/* Spacer */}
      <div className="h-32 md:24"></div>

      {/* BANNER */}
      <div className="px-4 lg:px-32 xl:px-48">
        <img
          src={image}
          alt="banner"
          className="w-full rounded-lg"
        />
      </div>

      {/* GRID */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-4 px-4 lg:px-32 xl:px-48 mt-6 mb-6">
        {Array(10)
          .fill()
          .map((_, i) => (
            <img
              key={i}
              src={image2}
              alt="category"
              className="w-full h-auto object-contain"
            />
          ))}
      </div>

      <Footer />
       
    </div>
    

    
  );
};



export default InstaMart;