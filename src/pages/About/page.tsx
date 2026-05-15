export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-14 transition-colors duration-300">

      {/* HERO SECTION */}
      <div className="text-center mb-14">

        {/* Badge */}
        <span className="inline-flex items-center gap-1.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full mb-4 tracking-wide">
         Trusted Healthcare
        </span>

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
          About Us
        </h1>

        <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
          We are a modern healthcare platform focused on providing safe,
          fast, and reliable medical services including pharmacy,
          consultation, and home delivery.
        </p>

      </div>

      {/* MISSION / VISION */}
      <div className="grid md:grid-cols-2 gap-5 mb-16 max-w-4xl mx-auto">

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-3">
            <img
  src="/images/mission.png"
  alt="Mission"
  className="w-9 h-9 rounded-lg object-cover"
/>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Our Mission
            </h2>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            To make healthcare accessible to everyone by providing fast
            and reliable digital pharmacy solutions.
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center gap-3 mb-3">
            <img
  src="/images/vision.png"
  alt="Vision"
  className="w-9 h-9 rounded-lg object-cover"
/>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Our Vision
            </h2>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            To become a leading digital healthcare platform trusted by
            thousands of users nationwide.
          </p>
        </div>

      </div>

      {/* TEAM SECTION */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Meet Our Team
        </h2>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">
          The people behind your health
        </p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 max-w-4xl mx-auto">

        {/* MEMBER 1 */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-300">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center text-emerald-700 dark:text-emerald-400 text-2xl font-bold">
            M
          </div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1">
            Muhammad Ali
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            CEO & Founder
          </span>
        </div>

        {/* MEMBER 2 */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-300">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-700 dark:text-blue-400 text-2xl font-bold">
            S
          </div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1">
            Sara Ahmed
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            Pharmacist
          </span>
        </div>

        {/* MEMBER 3 */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 text-center hover:-translate-y-1 hover:shadow-md transition-all duration-300">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center text-purple-700 dark:text-purple-400 text-2xl font-bold">
            M
          </div>
          <h3 className="text-base font-semibold text-gray-800 dark:text-white mb-1">
            Muhammad Usman
          </h3>
          <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
            Developer
          </span>
        </div>

      </div>

    </div>
  );
}