import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

// images
import scan from "../assets/images/scan.png";

// data FILES
import Restaurantsdata from "../data/Restaurantsdata";
import { Orderfood } from "../data/Orderfood";
import { Ordergrocery } from "../data/Ordergrocery";
import { foodItems } from "../data/foodItems";
import { grocerydata } from "../data/grocerydata";
import { useNavigate } from "react-router";

const Order = () => {
  const navigate = useNavigate()
  return (
    <section className="w-full">

      {/* ================= FOOD CATEGORIES ================= */}
      <div className="flex items-center justify-between px-8 mt-8 md:px-28">
        <h1 className="text-2xl font-extrabold">Order our best food options</h1>
        <div className="flex gap-4">
          <FaArrowLeft className="w-7 h-7 bg-gray-100 rounded-full text-gray-400" />
          <FaArrowRight className="w-7 h-7 bg-gray-200 rounded-full text-gray-700" />
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-6 px-8 mt-8 md:px-16">
        {foodItems.map((item, i) => (
          <div key={i} className="text-center"
           onClick={() => navigate(`/order/${item.title}`)}>
            <img
              src={item.img}
              alt={item.title}
              className="w-20 h-20 mx-auto cursor-pointer hover:scale-110 transition"
            />
            <p className="mt-2 text-sm font-medium">
              {item.title}
            </p>
          </div>
        ))}
      </div>


      {/* ================= GROCERY ================= */}
      <div className="flex items-center justify-between px-8 mt-8 md:px-28">
        <h1 className="text-2xl font-extrabold">Shop groceries on Instamart</h1>
        <div className="flex gap-4">
          <FaArrowLeft className="w-7 h-7 bg-gray-100 rounded-full text-gray-400" />
          <FaArrowRight className="w-7 h-7 bg-gray-200 rounded-full text-gray-700" />
        </div>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-6 gap-6 px-8 mt-8 md:px-16">
        {grocerydata.map((item, i) => (
          <div key={i} className="text-center"
          onClick={() => navigate(`/grocery/${item.title.toLowerCase()}`)}>
            <img
              src={item.img}
              alt={item.title}
              className="w-24 h-24 mx-auto cursor-pointer hover:scale-110 transition"
            />
            <p className="mt-2 text-sm font-medium">
              {item.title}
            </p>
          </div>
        ))}
      </div>


      {/* ================= DISCOVER RESTAURANTS ================= */}
      <div className="flex items-center justify-between px-8 mt-8  md:px-28">
        <h1 className="text-2xl font-extrabold">
          Discover best restaurants on Dineout
        </h1>
        <div className="flex gap-4">
          <FaArrowLeft className="w-7 h-7 bg-gray-100 rounded-full text-gray-400" />
          <FaArrowRight className="w-7 h-7 bg-gray-200 rounded-full text-gray-700" />
        </div>
      </div>

      <div className="flex gap-6 px-8 overflow-x-auto scrollbar-hide mt-6 md:px-28  ">
        {Restaurantsdata.map((item) => (
          <div
            key={item.id}
            className="min-w-[85%] md:min-w-[33%] lg:min-w-[25%] bg-white shadow-md rounded-2xl overflow-hidden"
          >
            <div className="relative h-48">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute bottom-0 w-full bg-black/50 text-white flex justify-between px-3 py-2">
                <p className="text-sm font-semibold truncate">{item.title}</p>
                <span className="bg-green-600 px-2 py-1 rounded text-xs">
                  {item.rating}
                </span>
              </div>
            </div>

            <div className="p-3 space-y-1 text-sm text-gray-600">
              <p>{item.category}</p>
              <div className="flex justify-between">
                <span>{item.price}</span>
                <span>{item.distance}</span>
              </div>
              <div className="bg-green-100 text-green-700 rounded px-2 py-1">
                {item.offer}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= SCAN IMAGE ================= */}
      <div className="mt-24">
        <img src={scan} alt="scan" className="w-full" />
      </div>

      {/* ================= CITIES ================= */}
      <div className="mt-16 px-8 md:px-32">
        <h1 className="text-3xl font-bold mb-6">Cities with food delivery</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Orderfood.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl h-24 flex items-center justify-center text-center font-medium"
            >
              {item.title}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 px-8 md:px-32 mb-20">
        <h1 className="text-3xl font-bold mb-6">Cities with grocery delivery</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Ordergrocery.map((item) => (
            <div
              key={item.id}
              className="border rounded-xl h-24 flex items-center justify-center text-center font-medium"
            >
              {item.title}
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Order;
