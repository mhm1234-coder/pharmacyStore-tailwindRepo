export default function Services() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-10 transition-colors duration-300">

      {/* TITLE */}
      <div className="text-center mb-6">
        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white tracking-tight">
          Our Services
        </h2>
        <div className="mx-auto mt-3 w-16 h-1 bg-red-600 rounded-full" />
      </div>

      {/* BANNER */}
      <section className="bg-gradient-to-r from-red-700 to-red-500 dark:from-red-900 dark:to-red-800 p-5 rounded-2xl text-center mb-10 shadow-md transition-colors duration-300">
        <p className="text-white font-medium text-base tracking-wide">
          We offer a range of services to meet your healthcare needs
        </p>
      </section>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* CARD 1 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col items-center">
          <div className="w-12 h-1 bg-red-500 rounded-full mb-5" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
            24/7 Pharmacy
          </h3>
          <img src="/images/pharmacy.png" alt="24/7 Pharmacy" className="w-16 h-16 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
            Order medicines anytime, anywhere with fast and reliable service
          </p>
          <a
            href="/home"
            className="mt-auto inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Shop Now
          </a>
        </div>

        {/* CARD 2 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col items-center">
          <div className="w-12 h-1 bg-red-500 rounded-full mb-5" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
            Home Delivery
          </h3>
          <img src="/images/delivery.png" alt="Home Delivery" className="w-16 h-16 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
            Get your medicines delivered directly to your doorstep hassle-free
          </p>
          <a
            href="/cart"
            className="mt-auto inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Shop Now
          </a>
        </div>

        {/* CARD 3 */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col items-center">
          <div className="w-12 h-1 bg-red-500 rounded-full mb-5" />
          <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
            Online Consultation
          </h3>
          <img src="/images/online.png" alt="Online Consultation" className="w-16 h-16 mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 leading-relaxed">
            Consult our expert pharmacists for any health-related queries anytime
          </p>
          <a
            href="/contact"
            className="mt-auto inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-6 py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Contact Us
          </a>
        </div>

      </div>

    </div>
  );
}