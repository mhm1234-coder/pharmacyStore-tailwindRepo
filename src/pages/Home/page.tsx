import { useCart } from "../../context/CartContext";
import { useLocation } from "react-router-dom";

export default function Home() {
  const { addToCart } = useCart();
  const location = useLocation();

  const query = new URLSearchParams(location.search).get("q") || "";

  const products = [
    { name: "Panadol", desc: "Relieves pain & fever", price: 15, img: "/images/panadol.png" },
    { name: "Vitamin C", desc: "Boost immunity daily", price: 20, img: "/images/vitamins.png" },
    { name: "Cough Syrup", desc: "Soothes throat fast", price: 25, img: "/images/syrup.png" },
    { name: "Baby Care", desc: "Gentle baby wellness", price: 22, img: "/images/babycare.png" },
  ];

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  const bannerItems = [
    {text: "Get 50% off on your first order! Use code: FIRST50" },
    { text: "Free delivery on orders above Rs 500" },
    {text: "Consult our pharmacists online for any health-related queries" },
    { text: "We care for your health and wellness" },
    { text: "Shop with confidence at Pharmacy Store — Your trusted online pharmacy partner" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-10 transition-colors duration-300">

      {/* HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-red-700 to-red-500 dark:from-gray-800 dark:to-gray-700 p-10 rounded-2xl shadow-lg mb-10 transition-colors duration-300">

        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-snug">
            Welcome to <span className="underline decoration-red-300">Pharmacy Store</span>
          </h1>
          <p className="text-red-100 dark:text-gray-300 text-xl font-semibold">
             Trusted Online Pharmacy
          </p>
          <p className="text-red-200 dark:text-gray-400 text-sm">
            Quality medicines delivered to your doorstep
          </p>
        </div>

        <div className="mt-6 md:mt-0">
          <img
            src="/images/pharmacytrusts.png"
            className="w-40 md:w-52 drop-shadow-lg"
            alt="pharmacy"
          />
        </div>

      </section>

      {/* BANNER */}
      <section className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 p-6 rounded-2xl mb-10 transition-colors duration-300">
        <h3 className="text-red-700 dark:text-red-400 font-bold text-sm uppercase tracking-widest mb-4">
         Latest Offers & Updates
        </h3>
        <div className="space-y-3">
          {bannerItems.map((item, i) => (
            <div key={i} className="flex items-start gap-3 text-gray-700 dark:text-gray-200 text-sm">
              <span className="text-base mt-0.5"></span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED PRODUCTS HEADING */}
      <div className="flex items-center gap-3 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Featured Products
        </h2>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
        {query && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Results for: <span className="text-red-600 font-medium">"{query}"</span>
          </span>
        )}
      </div>

      {/* PRODUCT GRID */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400 dark:text-gray-500">
          <p className="text-5xl mb-4">🔍</p>
          <p className="text-lg font-medium">No products found for "{query}"</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <div
              key={p.name}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              {/* IMAGE */}
              <div className="bg-red-50 dark:bg-gray-700 rounded-xl p-3 mb-4">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-24 h-24 object-contain"
                />
              </div>

              {/* INFO */}
              <h3 className="text-base font-bold text-gray-800 dark:text-white mb-1">
                {p.name}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-xs mb-3">
                {p.desc}
              </p>

              {/* PRICE */}
              <p className="text-red-600 font-bold text-lg mb-4">
                Rs {p.price}
              </p>

              {/* BUTTON */}
              <button
                onClick={() => addToCart(p.name, p.price)}
                className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-semibold py-2 px-4 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
              >
                 Add to Cart
              </button>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}