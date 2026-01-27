const STATUS_STYLES = {
  ok: "from-emerald-500 to-green-400",
  warning: "from-amber-500 to-orange-400",
  danger: "from-red-500 to-pink-500",
};

const StatusCard = ({ label, value, status = "ok" }) => {
  return (
    <div
      className="
        flex items-center justify-between
        rounded-2xl
        bg-white/70 backdrop-blur
        p-4
        shadow-[0_10px_25px_rgba(0,0,0,0.08)]
      "
    >
      <span className="text-sm text-slate-600">
        {label}
      </span>

      <span
        className={`
          rounded-full
          px-3 py-1
          text-xs font-semibold text-white
          bg-gradient-to-r ${STATUS_STYLES[status]}
        `}
      >
        {value}
      </span>
    </div>
  );
};

export default StatusCard;
