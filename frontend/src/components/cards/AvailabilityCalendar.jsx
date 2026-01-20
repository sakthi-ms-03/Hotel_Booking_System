import { useState } from "react";
import { format, addDays } from "date-fns";

const AvailabilityCalendar = ({ room = "Your Hotel" }) => {
  const [blockedDates, setBlockedDates] = useState([
    "2026-01-20",
    "2026-01-22",
  ]);

  const today = new Date();

  const days = Array.from({ length: 14 }).map((_, i) =>
    addDays(today, i)
  );

  const toggleDate = (dateStr) => {
    if (blockedDates.includes(dateStr)) {
      setBlockedDates(blockedDates.filter((d) => d !== dateStr));
    } else {
      setBlockedDates([...blockedDates, dateStr]);
    }
  };

  return (
    <div className="space-y-4">

      {/* HEADER */}
      <div>
        <h3 className="text-lg font-semibold text-slate-900">
          Availability for{" "}
          <span className="text-indigo-600">{room}</span>
        </h3>
        <p className="text-sm text-slate-500">
          Click a date to block or open availability
        </p>
      </div>

      {/* CALENDAR GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const isBlocked = blockedDates.includes(dateStr);

          return (
            <button
              key={dateStr}
              onClick={() => toggleDate(dateStr)}
              className={`
                h-24 w-full rounded-xl border text-sm transition
                flex flex-col items-center justify-center gap-1
                ${
                  isBlocked
                    ? "bg-red-100 border-red-300 text-red-600"
                    : "bg-green-50 border-green-300 text-green-700 hover:bg-green-100"
                }
              `}
            >
              {/* DATE */}
              <p className="text-base font-semibold leading-none">
                {format(day, "dd")}
              </p>

              {/* DAY */}
              <p className="text-xs text-slate-500 leading-none">
                {format(day, "EEE")}
              </p>

              {/* STATUS */}
              <p
                className={`text-xs font-medium leading-none ${
                  isBlocked ? "text-red-600" : "text-green-600"
                }`}
              >
                {isBlocked ? "Blocked" : "Available"}
              </p>
            </button>
          );
        })}
      </div>

      {/* LEGEND */}
      <div className="flex gap-6 text-sm mt-4">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-green-400 rounded-full" />
          Available
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 bg-red-400 rounded-full" />
          Blocked
        </div>
      </div>
    </div>
  );
};

export default AvailabilityCalendar;
