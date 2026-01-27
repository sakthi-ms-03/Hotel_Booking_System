import { useState } from "react";
import CalendarDayChip from "./CalendarDayChip";

const WEEK_DAYS = [
  { key: "sun", label: "S" },
  { key: "mon", label: "M" },
  { key: "tue", label: "T" },
  { key: "wed", label: "W" },
  { key: "thu", label: "T" },
  { key: "fri", label: "F" },
  { key: "sat", label: "S" },
];

const MiniCalendar = ({ events = [] }) => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(today);

  const year = today.getFullYear();
  const month = today.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const eventDays = events.map((e) => e.day);

  return (
    <div
      className="
        relative overflow-hidden
        rounded-3xl
        bg-white/80 backdrop-blur-xl
        p-6
        shadow-[0_25px_60px_rgba(0,0,0,0.12)]
      "
    >
      {/* SOFT BACKGROUND GLOW */}
      <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br from-purple-400/30 to-pink-400/30 blur-3xl" />

      {/* HEADER */}
      <div className="relative z-10 mb-4 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-slate-900">
          {today.toLocaleString("default", { month: "long" })} {year}
        </h4>
        <span className="text-xs text-slate-500">
          Calendar
        </span>
      </div>

      {/* WEEK DAYS */}
      <div className="relative z-10 mb-3 grid grid-cols-7 text-center text-xs font-medium text-slate-400">
        {WEEK_DAYS.map((day) => (
          <span key={day.key}>{day.label}</span>
        ))}
      </div>

      {/* DAYS GRID */}
      <div className="relative z-10 grid grid-cols-7 gap-2">
        {/* EMPTY CELLS */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${year}-${month}-${i}`} />
        ))}

        {/* DAYS */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);

          return (
            <CalendarDayChip
              key={`${year}-${month}-${day}`}
              day={day}
              isToday={
                date.toDateString() === today.toDateString()
              }
              isSelected={
                date.toDateString() ===
                selectedDate.toDateString()
              }
              hasEvent={eventDays.includes(day)}
              onClick={() => setSelectedDate(date)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default MiniCalendar;
