import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = ({cart}) => {
  // const { cart } = useContext(CartContext);
  // console.log(cart);

  if (!cart || cart.length === 0) {
    return (
      <div className="flex items-center justify-center h-[70vh] text-2xl font-semibold text-gray-600">
        Your Cart is Empty 🛒
      </div>
    );
  }

  // Total price calculate
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * (item.quantity || 1),
    0
  );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">

      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {cart.map((item, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-white p-4 rounded-xl shadow-md hover:shadow-lg transition"
        >
          {/* Item Image */}
          <img
            src={item.img}
            alt={item.item}
            className="w-24 h-24 object-cover rounded-lg"
          />

          {/* Item Details */}
          <div className="flex-1 ml-4">
            <h2 className="text-lg font-semibold">{item.name}</h2>
            <p className="text-gray-500 mt-1">Price: ₹{item.price}</p>
            <p className="text-gray-500 mt-1">Quantity: {item.quantity}</p>
          </div>

          {/* Subtotal */}
          <div className="text-right font-semibold text-orange-600">
            ₹{item.price * (item.quantity || 1)}
          </div>
        </div>
      ))}

      {/* Total Section */}
      <div className="flex justify-end mt-6 border-t pt-4 text-xl font-bold">
        Total: ₹{totalPrice}
      </div>

      {/* Checkout Button */}
      <div className="flex justify-end">
        <button className="bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;