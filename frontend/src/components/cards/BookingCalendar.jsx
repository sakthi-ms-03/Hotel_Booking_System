// src/components/cards/BookingCalendar.jsx

import { useState } from "react";
import { format, addDays } from "date-fns";

const BookingCalendar = () => {
  const today = new Date();
  const [selected, setSelected] = useState(format(today, "yyyy-MM-dd"));

  const days = Array.from({ length: 14 }).map((_, i) =>
    addDays(today, i)
  );

  return (
    <div className="bg-white rounded-xl p-5 shadow space-y-4">
      <h3 className="font-semibold text-lg">Booking Calendar</h3>

      <div className="grid grid-cols-7 gap-3">
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const isSelected = selected === dateStr;

          return (
            <button
              key={dateStr}
              onClick={() => setSelected(dateStr)}
              className={`p-3 rounded-lg border text-center transition
                ${
                  isSelected
                    ? "bg-indigo-500 text-white border-indigo-500"
                    : "hover:bg-gray-100"
                }
              `}
            >
              <p className="text-sm font-medium">{format(day, "dd")}</p>
              <p className="text-xs">{format(day, "EEE")}</p>
            </button>
          );
        })}
      </div>

      <div className="border-t pt-3 text-sm text-gray-500">
        Selected date:{" "}
        <span className="font-medium text-gray-700">
          {selected}
        </span>
      </div>
    </div>
  );
};

export default BookingCalendar;
