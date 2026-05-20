import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { clearCart } = useCart();
  const navigate = useNavigate();

  // ✅ HARDCODED ITEMS — manually display hone wale
  const cartItems = [
    { name: "Panadol Extra", price: 120, qty: 2 },
    { name: "Vitamin C 1000mg", price: 300, qty: 1 },
    { name: "Baby Lotion", price: 450, qty: 1 },
  ];

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-6 py-12 transition-colors duration-300">

      {/* TITLE */}
      <div className="mb-8">
        <h2 className="text-4xl font-extrabold text-gray-800 dark:text-white tracking-tight">
          Your Cart
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Review your items before checkout
        </p>
      </div>

      {/* EMPTY STATE */}
      {cartItems.length === 0 ? (
        <div className="text-center mt-20">
          <p className="text-6xl mb-4">🛒</p>
          <p className="text-gray-500 dark:text-gray-300 text-lg">
            Your cart is empty
          </p>
        </div>
      ) : (
        <div className="space-y-4">

          {/* CART ITEMS */}
          {cartItems.map((item, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md flex justify-between items-center border border-gray-100 dark:border-gray-700 hover:shadow-lg transition"
            >
              <div>
                <p className="font-semibold text-gray-800 dark:text-white text-lg">
                  {item.name}
                </p>
                <p className="text-gray-500 dark:text-gray-300 text-sm mt-1">
                  Quantity: <span className="font-medium">{item.qty}</span>
                </p>
              </div>

              <p className="font-bold text-gray-900 dark:text-white text-lg">
                Rs {item.price * item.qty}
              </p>
            </div>
          ))}

          {/* TOTAL CARD */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg flex justify-between items-center mt-8 border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white">
              Total Amount
            </h3>
            <p className="text-2xl font-extrabold text-red-600">
              Rs {total}
            </p>
          </div>

          {/* BUTTONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

            <button
              onClick={() => navigate("/checkout")}
              className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition"
            >
              Clear Cart
            </button>

          </div>

        </div>
      )}
    </div>
  );
}