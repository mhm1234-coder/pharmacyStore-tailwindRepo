export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-10 transition-colors duration-300">

      {/* HEADER */}
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800 dark:text-white mb-5 tracking-tight">
          Dashboard
        </h2>

        <section className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-red-700 to-red-500 dark:from-red-900 dark:to-red-800 p-8 rounded-2xl shadow-lg transition-colors duration-300">
          <div className="space-y-2">
            <p className="text-xl font-bold text-white leading-snug">
              Welcome back! We Manage your orders and prescriptions
            </p>
            <p className="text-red-100 dark:text-red-200 text-sm">
              Track your orders, manage prescriptions, and access your account details.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <img
              src="/images/dashboardimage.png"
              className="w-36 md:w-44 drop-shadow-lg"
              alt="dashboard"
            />
          </div>
        </section>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center border-t-4 border-red-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
            Total Orders
          </p>
          <h2 className="text-4xl font-extrabold text-red-600">12</h2>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center border-t-4 border-yellow-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
            Active Orders
          </p>
          <h2 className="text-4xl font-extrabold text-yellow-500">2</h2>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center border-t-4 border-green-500 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-widest mb-2">
            Total Spent
          </p>
          <h2 className="text-4xl font-extrabold text-green-600">Rs 3450</h2>
        </div>

      </div>

      {/* RECENT ORDERS */}
      <div className="flex items-center gap-3 mb-5">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Recent Orders</h3>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
      </div>

      <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-2xl shadow-md mb-10 border border-gray-100 dark:border-gray-700 transition-colors duration-300">
        <table className="w-full text-left text-sm">

          <thead className="bg-red-600 text-white">
            <tr>
              <th className="px-5 py-4 font-semibold rounded-tl-2xl">Order ID</th>
              <th className="px-5 py-4 font-semibold">Medicine</th>
              <th className="px-5 py-4 font-semibold">Status</th>
              <th className="px-5 py-4 font-semibold rounded-tr-2xl">Amount</th>
            </tr>
          </thead>

          <tbody className="text-gray-700 dark:text-gray-300">

            <tr className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors duration-150">
              <td className="px-5 py-4 font-medium">#101</td>
              <td className="px-5 py-4">Panadol</td>
              <td className="px-5 py-4">
                <span className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 text-xs font-semibold px-3 py-1 rounded-full">
                  Delivered
                </span>
              </td>
              <td className="px-5 py-4 font-medium">Rs 120</td>
            </tr>

            <tr className="border-t border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-850 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-150">
              <td className="px-5 py-4 font-medium">#102</td>
              <td className="px-5 py-4">Vitamin C</td>
              <td className="px-5 py-4">
                <span className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300 text-xs font-semibold px-3 py-1 rounded-full">
                  Processing
                </span>
              </td>
              <td className="px-5 py-4 font-medium">Rs 300</td>
            </tr>

            <tr className="border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors duration-150">
              <td className="px-5 py-4 font-medium">#103</td>
              <td className="px-5 py-4">Baby Care</td>
              <td className="px-5 py-4">
                <span className="bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 text-xs font-semibold px-3 py-1 rounded-full">
                  Cancelled
                </span>
              </td>
              <td className="px-5 py-4 font-medium">Rs 450</td>
            </tr>

          </tbody>
        </table>
      </div>

      {/* QUICK ACTIONS */}
      <div className="flex items-center gap-3 mb-5">
        <h3 className="text-xl font-bold text-gray-800 dark:text-white">Quick Actions</h3>
        <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-1">Shop Medicines</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Browse pharmacy products</p>
          <a href="/products" className="inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md">
            Shop Now
          </a>
          <img src="/images/shop.png" className="w-24 mx-auto mt-5 opacity-90" />
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-1">Track Orders</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Check your delivery status</p>
          <a href="/cart" className="inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md">
            View Cart
          </a>
          <img src="/images/trackorder.png" className="w-24 mx-auto mt-5 opacity-90" />
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-700">
          <h3 className="text-base font-bold text-gray-800 dark:text-white mb-1">24/7 Support Services</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Contact pharmacy team</p>
          <a href="/contact" className="inline-block bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md">
            Contact
          </a>
          <img src="/images/support.png" className="w-24 mx-auto mt-5 opacity-90" />
        </div>

      </div>

    </div>
  );
}