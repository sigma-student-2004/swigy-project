import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductsByCategory } from "../services/productServices.js";

const GroceryPage = () => {
  const { category } = useParams();

  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProductsByCategory(category);
        setProducts(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [category]);

  return (
    <div className="px-6 md:px-20 py-8 bg-gray-50 min-h-screen">

      <h1 className="text-3xl font-bold mb-6 capitalize">
        {category}
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">

        {products.map((item, i) => (
          <div key={i} className="bg-white p-4 rounded shadow">

            <img
              src={item.img}
              alt={item.name}
              className="w-20 h-20 mx-auto"
            />

            <h2 className="text-center mt-2 font-semibold">
              {item.name}
            </h2>

            <p className="text-center text-green-600 font-bold">
              ₹{item.price}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default GroceryPage;