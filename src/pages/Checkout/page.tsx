import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  function handleOrder(e: React.FormEvent) {
    e.preventDefault();

    if (!address || !phone) {
      alert("Please fill all details");
      return;
    }

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const order = {
      items: cart,
      total,
      address,
      phone,
      date: new Date().toLocaleString(),
    };

    console.log("ORDER PLACED:", order);

    clearCart();

    alert("Order placed successfully 🎉");

    navigate("/");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-6 py-12 flex justify-center items-center transition-colors duration-300">

      <div className="w-full max-w-lg bg-white/90 dark:bg-gray-800/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">

        {/* TITLE */}
        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-2 text-center tracking-tight">
          Checkout
        </h2>

        <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
          Complete your order details
        </p>

        {/* ORDER SUMMARY */}
        <div className="mb-6 bg-gray-100 dark:bg-gray-700 p-5 rounded-xl flex justify-between items-center">
          <p className="text-gray-700 dark:text-gray-200 font-medium">
            Items: {cart.length}
          </p>

          <p className="text-lg font-extrabold text-red-600">
            Rs {total}
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleOrder} className="space-y-5">

          <input
            type="text"
            placeholder="Enter Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />

          <input
            type="text"
            placeholder="Enter Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition"
          />

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition"
          >
            Place Order
          </button>

        </form>

      </div>

    </div>
  );
}