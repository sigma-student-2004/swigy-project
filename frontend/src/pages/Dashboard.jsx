import React, { useContext, useState } from 'react'
import { SiSwiggy } from "react-icons/si";
import { CiSearch } from "react-icons/ci";
import { PiBagSimpleBold, PiShoppingCartBold } from "react-icons/pi";
import { BiSolidOffer } from "react-icons/bi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

import { foodItems } from "../data/foodItems";
import foodData from '../data/foodData';
import Footer from '../component/Footer';
import { useNavigate, Outlet } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Cart from '../component/Cart';

const Dashboard = ({cart,setCart}) => {
  const navigate = useNavigate();
  //this is use contextAPI
  // const { cart } = useContext(CartContext);

  return (
    <>


      <section className="w-full bg-gray-50 ">

        {/* ================= NAVBAR ================= */}
        <nav className="w-full bg-white  fixed top-0 z-50 ">
          <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

            {/* LOGO */}
            <div className="flex items-center gap-4">
              <SiSwiggy className="h-10 w-10 text-orange-600" />
              <span className="text-lg font-semibold underline flex items-center gap-1 cursor-pointer">
                Others <IoIosArrowDown />
              </span>
            </div>

            {/* MENU */}
            <ul className="hidden md:flex items-center gap-8 text-xl font-semibold cursor-pointer">
              <li className="flex items-center gap-2">
                <PiBagSimpleBold /> Swiggy Corporate
              </li>
              <li className="flex items-center gap-2">
                <CiSearch /> Search
              </li>
              <li className="flex items-center gap-2">
                <BiSolidOffer /> Offers
              </li>
              <li className="flex items-center gap-2">
                <FaRegUserCircle /> Sign In
              </li>
              {/* <li className="flex items-center gap-2" onClick={()=>navigate("/cart")}>
              <PiShoppingCartBold /> 
              
            </li> */}
              <li
                className="flex items-center gap-2 relative cursor-pointer"
                onClick={() => navigate("/cart")}
              >
                <PiShoppingCartBold size={22} />
                Cart

                {/* 🔥 Cart Count Badge */}
                {cart.length > 0 && (
                  <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                    {cart.reduce((total, item) => total + (item.quantity || 1), 0)}
                  </span>
                )}
              </li>
            </ul>
          </div>
        </nav>

        {/* ================= INSTAMART ================= */}
        <div className="max-w-7xl mx-auto px-6 mt-18">

          <div className="flex items-center justify-between pt-4">
            <h1 className="text-2xl font-extrabold ">
              What's on your mind?
            </h1>
            <div className="flex gap-3">
              <FaArrowLeft className="w-8 h-8 bg-gray-100 rounded-full text-gray-400" />
              <FaArrowRight className="w-8 h-8 bg-gray-200 rounded-full text-gray-700" />
            </div>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6 mt-8">
            {foodItems.map((item, index) => (
              <div key={index} className="text-center" onClick={() => navigate(`/dashboard/${item.title}`)}>
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-24 h-24 mx-auto rounded-full cursor-pointer hover:scale-110 transition"
                />
                <p className="mt-2 text-sm font-medium">{item.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RESTAURANTS ================= */}
        <div className="max-w-7xl mx-auto px-6 py-10">
          <h1 className="text-2xl font-extrabold mb-8">
            Popular Restaurants Near You
          </h1>

          {/* SCROLL CONTAINER */}
          <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">

            {foodData.map((food) => (
              <div
                key={food.id}
                className="min-w-64 bg-white rounded-2xl shadow-md overflow-hidden hover:scale-95 transition"
              >
                <img
                  src={food.image}
                  alt={food.item}
                  className="w-full h-40 object-cover"
                />

                <div className="p-4 space-y-1">
                  <h2 className="font-bold text-lg">{food.item}</h2>
                  <p className="text-gray-600 text-sm">{food.title}</p>

                  <div className="flex justify-between text-sm mt-2">
                    <span className="bg-green-600 text-white px-2 py-1 rounded">
                      ⭐ {food.rating}
                    </span>
                    <span>{food.time}</span>
                  </div>

                  <div className="flex justify-between items-center mt-2">
                    <span className="font-semibold text-orange-600">
                      ₹{food.price}
                    </span>
                    <span className="text-gray-500 text-sm">
                      {food.location}
                    </span>
                  </div>
                </div>



              </div>
            ))}

          </div>


          {/* ================= RESTAURANTS ================= */}
          <div className="max-w-7xl mx-auto px-6 py-10">
            <h1 className="text-2xl font-extrabold mb-8">
              Restaurants with online food delivery in Indore
            </h1>

            {/* SCROLL CONTAINER */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {foodData.map((food) => (
                <div
                  key={food.id}
                  className="min-w-64 bg-white rounded-2xl shadow-md overflow-hidden hover:scale-95 transition"
                >
                  <img
                    src={food.image}
                    alt={food.item}
                    className="w-full h-40 object-cover"
                  />

                  <div className="p-4 space-y-1">
                    <h2 className="font-bold text-lg">{food.item}</h2>
                    <p className="text-gray-600 text-sm">{food.title}</p>

                    <div className="flex justify-between text-sm mt-2">
                      <span className="bg-green-600 text-white px-2 py-1 rounded">
                        ⭐ {food.rating}
                      </span>
                      <span>{food.time}</span>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <span className="font-semibold text-orange-600">
                        ₹{food.price}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {food.location}
                      </span>
                    </div>
                  </div>



                </div>
              ))}

            </div>
          </div>
        </div>

        <Outlet context={{cart,setCart}}/>
        <Footer />


      </section>
    </>
  )
}




export default Dashboard
