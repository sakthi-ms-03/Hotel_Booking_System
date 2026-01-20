// src/components/cards/RatingSummary.jsx

import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const RatingSummary = () => {
  const data = {
    average: 4.4,
    totalReviews: 268,
    breakdown: {
      5: 160,
      4: 70,
      3: 25,
      2: 8,
      1: 5,
    },
  };

  const renderStars = (value) => {
    const full = Math.floor(value);
    const half = value % 1 >= 0.5;

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: full }).map((_, i) => (
          <FaStar key={i} className="text-yellow-400" />
        ))}
        {half && <FaStarHalfAlt className="text-yellow-400" />}
      </div>
    );
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-6">

      {/* HEADER */}
      <div>
        <h3 className="text-lg font-semibold">Rating Summary</h3>
        <p className="text-sm text-gray-500">Guest review performance</p>
      </div>

      {/* AVERAGE */}
      <div className="flex items-center gap-4">
        <div className="text-4xl font-bold text-yellow-500">
          {data.average}
        </div>
        <div>
          {renderStars(data.average)}
          <p className="text-sm text-gray-500">
            {data.totalReviews} total reviews
          </p>
        </div>
      </div>

      {/* BREAKDOWN */}
      <div className="space-y-3">
        {[5, 4, 3, 2, 1].map((star) => {
          const count = data.breakdown[star];
          const percent = Math.round(
            (count / data.totalReviews) * 100
          );

          return (
            <div key={star} className="flex items-center gap-3">
              <span className="w-6 text-sm">{star}★</span>
              <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-yellow-400 h-2"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="w-10 text-sm text-gray-500">
                {percent}%
              </span>
            </div>
          );
        })}
      </div>

      {/* ACTION */}
      <button className="w-full mt-3 border border-yellow-400 text-yellow-600 py-2 rounded-lg hover:bg-yellow-50">
        View All Reviews
      </button>
    </div>
  );
};

export default RatingSummary;
