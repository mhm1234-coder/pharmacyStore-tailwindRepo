import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";

export default function Profile() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const userEmail = localStorage.getItem("user");

  function handleLogout() {
    localStorage.removeItem("user");
    alert("Logged out successfully");
    navigate("/login");
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-10 flex items-center justify-center transition-colors duration-300">

      <div className="w-full max-w-md bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-8 text-center">

        {/* ✅ AVATAR — Pharmacy Store theme ke mutabiq */}
        <div className="w-[72px] h-[72px] mx-auto mb-4 rounded-full overflow-hidden border-4 border-red-500 shadow-md">
          <img
            src="https://api.dicebear.com/7.x/initials/svg?seed=PharmacyUser&backgroundColor=dc2626&textColor=ffffff"
            alt="Profile Avatar"
            className="w-full h-full object-cover"
          />
        </div>

        {/* TITLE */}
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1 tracking-tight">
          My Profile
        </h2>

        {/* EMAIL */}
        <p className="text-sm text-gray-400 dark:text-gray-500 mb-6">
          {userEmail ? userEmail : "No user logged in"}
        </p>

        {/* INFO BOX */}
        <div className="bg-gray-50 dark:bg-gray-700/50 border border-gray-100 dark:border-gray-700 rounded-xl p-4 mb-6 text-left divide-y divide-gray-100 dark:divide-gray-700">

          <div className="flex items-center justify-between py-2.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Status</span>
            <span className="text-xs font-medium bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 px-2.5 py-1 rounded-full">
              ● Active
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Cart Items</span>
            <span className="text-sm font-semibold text-gray-800 dark:text-white">
              {totalItems}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5">
            <span className="text-sm text-gray-500 dark:text-gray-400">Account Type</span>
            <span className="text-xs font-medium bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400 px-2.5 py-1 rounded-full">
              Free Member
            </span>
          </div>

        </div>

        {/* ACTION BUTTONS */}
        <div className="space-y-2.5">

          <button
            onClick={() => navigate("/cart")}
            className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            View Cart
          </button>

          <button
            onClick={() => navigate("/services")}
            className="w-full bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Browse Services
          </button>

          <button
            onClick={handleLogout}
            className="w-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/40 py-2.5 rounded-xl text-sm font-medium hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors duration-200"
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}