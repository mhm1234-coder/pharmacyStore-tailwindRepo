import { toast } from "react-toastify";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../../context/CartContext";

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useCart();

  const [search, setSearch] = useState("");
  const [user, setUser] = useState(localStorage.getItem("user"));

  useEffect(() => {
    const handleStorageChange = () => {
      setUser(localStorage.getItem("user"));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  function handleLogout() {
    localStorage.removeItem("user");
    setUser(null);
    toast.info("Logged out successfully");
    navigate("/login");
  }

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const toggleDark = () => {
    setDarkMode(prev => {
      const newMode = !prev;
      if (newMode) {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
      return newMode;
    });
  };

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate("/?q=" + search);
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const linkClass = (path: string) =>
    location.pathname === path
      ? "text-red-600 font-semibold border-b-2 border-red-600 pb-0.5"
      : "text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 pb-0.5 border-b-2 border-transparent hover:border-red-400";

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-lg border-b border-gray-100 dark:border-gray-800 px-6 py-3 flex flex-col md:flex-row items-center justify-between gap-3 transition-colors duration-300">

      {/* LOGO */}
      <Link to="/" className="text-2xl font-extrabold text-red-600 tracking-tight hover:text-red-700 transition-colors duration-200">
        Pharmacy Store
      </Link>

      {/* SEARCH */}
      <form onSubmit={handleSearch} className="flex w-full md:w-1/3 shadow-sm">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search medicines..."
          className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-l-lg bg-white dark:bg-gray-800 text-black dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent transition"
        />
        <button
          type="submit"
          className="bg-red-600 text-white px-5 py-2 rounded-r-lg text-sm font-medium hover:bg-red-700 active:bg-red-800 transition-all duration-200"
        >
          Search
        </button>
      </form>

      {/* NAV LINKS */}
      <ul className="flex flex-wrap items-center gap-3 text-sm font-medium">

        <li><Link className={linkClass("/")} to="/">Home</Link></li>
        <li><Link className={linkClass("/dashboard")} to="/dashboard">Dashboard</Link></li>
        <li><Link className={linkClass("/services")} to="/services">Services</Link></li>

        {/* CART */}
        <li>
          <Link to="/cart" className={`relative inline-flex items-center gap-1 ${linkClass("/cart")}`}>
            Cart
            {totalItems > 0 && (
              <span className="animate-pulse bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold min-w-[20px] text-center">
                {totalItems}
              </span>
            )}
          </Link>
        </li>

        <li><Link className={linkClass("/contact")} to="/contact">Contact</Link></li>
        <li><Link className={linkClass("/about")} to="/about">About</Link></li>
        <li><Link className={linkClass("/reviews")} to="/reviews">Reviews</Link></li>

        {/* ✅ PROFILE — AB HAMESHA SHOW HOGA */}
        <li><Link className={linkClass("/profile")} to="/profile">Profile</Link></li>

        {/* AUTH */}
        {!user ? (
          <>
            <li>
              <Link to="/login" className="text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 transition-colors duration-200 pb-0.5 border-b-2 border-transparent hover:border-red-400">
                Login
              </Link>
            </li>
            <li>
              <Link to="/signup" className="bg-red-600 text-white text-sm px-4 py-1.5 rounded-lg hover:bg-red-700 transition-all duration-200 font-medium shadow-sm">
                Signup
              </Link>
            </li>
          </>
        ) : (
          <>
            <li>
              <button
                onClick={handleLogout}
                className="text-sm text-gray-600 dark:text-gray-300 hover:text-red-600 dark:hover:text-red-400 transition-colors duration-200 pb-0.5 border-b-2 border-transparent hover:border-red-400"
              >
                Logout
              </button>
            </li>
          </>
        )}

        {/* DARK MODE */}
        <li>
          <button
            onClick={toggleDark}
            className="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 text-sm px-3 py-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-105 transition-all duration-200 font-medium shadow-sm"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </li>

      </ul>
    </nav>
  );
}