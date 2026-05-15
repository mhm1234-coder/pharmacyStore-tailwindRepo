export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white mt-16">

      {/* MAIN FOOTER */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* BRAND */}
        <div>
          <h3 className="text-2xl font-extrabold mb-3 tracking-tight">
            Pharmacy Store
          </h3>
          <p className="text-gray-400 leading-relaxed">
            Your trusted online pharmacy platform delivering quality medicines
            with care and reliability.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>

          <ul className="space-y-3 text-gray-400">
            <li>
              <a href="/" className="hover:text-white transition">
                Home
              </a>
            </li>
            <li>
              <a href="/products" className="hover:text-white transition">
                Products
              </a>
            </li>
            <li>
              <a href="/services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="/contact" className="hover:text-white transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Support</h3>

          <p className="text-gray-400 mb-2">
            24/7 Customer Care Available
          </p>

          <p className="text-gray-400">
            support@pharmacystore.com
          </p>

          <div className="mt-4 text-sm text-gray-500">
            Fast response within 24 hours
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 text-center py-5 text-gray-500 text-sm">
        © {new Date().getFullYear()} Pharmacy Store. All rights reserved.
      </div>

    </footer>
  );
}