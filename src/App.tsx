import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";

import Navbar from "./components/Navbar/page";
import Footer from "./components/Footer/page";

import Home from "./pages/Home/page";
import Cart from "./pages/Cart/page";
import Dashboard from "./pages/Dashboard/page";
import Services from "./pages/Services/page";
import Contact from "./pages/Contact/page";
import Register from "./pages/Register/page";
import About from "./pages/About/page";
import Profile from "./pages/Profile/page";
import Checkout from "./pages/Checkout/page";
import Reviews from "./pages/Review/page";
import Login from "./pages/Login/page";
import Signup from "./pages/Signup/page";

import { CartProvider } from "./context/CartContext";

export default function App() {

  // ✅ DARK MODE INITIAL SYNC FIX (ADDED ONLY THIS)
  useEffect(() => {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  return (
    <CartProvider>
      <BrowserRouter>

        <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">

          {/* NAVBAR */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/register" element={<Register />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
            </Routes>
          </main>

          {/* FOOTER */}
          <Footer />

        </div>

        <ToastContainer position="top-right" autoClose={2000} />

      </BrowserRouter>
    </CartProvider>
  );
}