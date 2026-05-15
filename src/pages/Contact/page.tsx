export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-6 py-12 flex flex-col items-center transition-colors duration-300">

      {/* TITLE SECTION */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-extrabold text-gray-800 dark:text-white mb-3 tracking-tight">
          Contact Us
        </h2>

        <p className="text-gray-600 dark:text-gray-300 text-center max-w-2xl leading-relaxed">
          Our supporting team is available to assist you with any questions or concerns you may have.
          We usually respond within 24 hours.
        </p>
      </div>

      {/* FORM CARD */}
      <form className="w-full max-w-md bg-white/90 dark:bg-gray-800/80 backdrop-blur-md p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 space-y-5 transition-all duration-300">

        {/* NAME */}
        <input
          type="text"
          placeholder="Your Full Name"
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
        />

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Your Email Address"
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
        />

        {/* MESSAGE */}
        <textarea
          placeholder="Write your message..."
          rows={5}
          className="w-full px-4 py-3 border border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none transition"
        ></textarea>

        {/* BUTTON */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Send Message
        </button>

      </form>

    </div>
  );
}