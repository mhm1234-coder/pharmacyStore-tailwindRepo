import React from "react";

export default function Reviews() {
  const reviews = [
    { name: "Ali Khan", rating: 5, comment: "Excellent service! Medicines delivered on time." },
    { name: "Sara Ahmed", rating: 4, comment: "Very good experience, easy to use website." },
    { name: "Muhammad Usman", rating: 5, comment: "UI is clean and fast delivery is amazing!" },
    { name: "Ayesha Malik", rating: 4, comment: "Helpful support team and smooth ordering process." },
  ];

  const avatarColors = [
    "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400",
    "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400",
    "bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-400",
    "bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-400",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 px-6 py-14 transition-colors duration-300">

      {/* TITLE */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
          Customer Reviews
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
          What our customers say about our pharmacy services and delivery experience.
        </p>
      </div>

      {/* REVIEWS GRID */}
      <div className="grid sm:grid-cols-2 md:grid-cols-2 gap-5 max-w-4xl mx-auto">

        {reviews.map((r, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:-translate-y-1 hover:shadow-md transition-all duration-300"
          >

            {/* TOP ROW — Avatar + Name + Rating Badge */}
            <div className="flex items-center gap-3 mb-4">

              {/* AVATAR */}
              <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-base flex-shrink-0 ${avatarColors[i]}`}>
                {r.name.charAt(0)}
              </div>

              {/* NAME + STARS */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-gray-800 dark:text-white leading-tight">
                  {r.name}
                </h3>
                <div className="text-yellow-400 text-xs mt-0.5 tracking-wide">
                  {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                </div>
              </div>

              {/* RATING BADGE */}
              <span className="text-xs font-medium bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 px-2.5 py-1 rounded-full flex-shrink-0">
                {r.rating}.0 ★
              </span>

            </div>

            {/* COMMENT */}
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed border-l-2 border-gray-100 dark:border-gray-700 pl-3">
              "{r.comment}"
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}