const CalendarDayChip = ({
  day,
  isToday,
  isSelected,
  hasEvent,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        relative flex h-10 w-10 items-center justify-center
        rounded-xl text-sm font-medium
        transition-all duration-200

        ${
          isSelected
            ? "bg-gradient-to-br from-purple-600 to-pink-500 text-white shadow-[0_10px_25px_rgba(236,72,153,0.45)] scale-105"
            : isToday
            ? "bg-purple-100 text-purple-700"
            : "text-slate-700 hover:bg-slate-100 hover:scale-105"
        }
      `}
    >
      {day}

      {/* EVENT DOT */}
      {hasEvent && !isSelected && (
        <span className="absolute bottom-1 h-1.5 w-1.5 rounded-full bg-pink-500" />
      )}
    </button>
  );
};

export default CalendarDayChip;
