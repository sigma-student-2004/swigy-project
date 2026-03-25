import { useNavigate, useParams } from "react-router-dom";
import itemsDetails from "../data/itemsDetails";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function ItemDetails({cart,setCart}) {

  const { title, name } = useParams();
  const [count, setCount] = useState(1);
  // const { addToCart } = useContext(CartContext);
  const navigate=useNavigate();

  // Find Category
  const selectedCategory = itemsDetails.find(
    (item) => item.title.toLowerCase() === title.toLowerCase()
  );

  if (!selectedCategory) {
    return <h1>Category not found</h1>;
  }

  // Find Product
  const selectedItem = selectedCategory.items.find(
    (item) => item.name.toLowerCase() === name.toLowerCase()
  );

  if (!selectedItem) {
    return <h1>Item not found</h1>;
  }

  const increase = () => setCount((prev) => prev + 1);

  const decrease = () => {
    if (count > 1) {
      setCount((prev) => prev - 1);
    }
  };

  // ✅ Correct Add To Cart
  const handleAddToCart = () => {

    setCart((prev) => {

      const exist = prev.find(
        (item) => item.id === selectedItem.id
      );

      if (exist) {

        return prev.map((item) =>
          item.id === selectedItem.id
            ? {
                ...item,
                quantity:
                  item.quantity + count,
              }
            : item
        );

      } else {

        return [
          ...prev,
          {
            ...selectedItem,
            quantity: count,
          },
        ];

      }

    });

    navigate("/cart");
           // Then navigate to cart page
};



  return (
    <div className="mt-8 mx-6">
      <h2 className="text-2xl font-bold mb-4">
        {selectedItem.name}
      </h2>

      <div className="p-6 border rounded-lg shadow-2xl max-w-md">

        <div className="relative">
          <img
            src={selectedItem.img}
            alt={selectedItem.name}
            className="w-full h-60 object-cover rounded-md"
          />

          {/* Quantity Buttons */}
          <div className="absolute bottom-3 right-3 flex items-center bg-white shadow-lg rounded-full">
            <button onClick={decrease} className="px-3 py-1 text-lg font-bold">-</button>
            <span className="px-3 font-semibold">{count}</span>
            <button onClick={increase} className="px-3 py-1 text-lg font-bold">+</button>
          </div>
        </div>

        <h4 className="font-bold mt-4 text-2xl">
          {selectedItem.name}
        </h4>

        <p className="text-green-600 text-xl font-bold">
          ₹{selectedItem.price}
        </p>

        {/* ✅ Add To Cart Button */}
        <button
          onClick={handleAddToCart}
          className="bg-orange-500 text-white px-4 py-2 rounded mt-4 w-full"
        >
          Add To Cart
        </button>

      </div>
    </div>
  );
}

export default ItemDetails;