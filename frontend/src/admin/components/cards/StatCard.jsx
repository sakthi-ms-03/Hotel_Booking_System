const StatCard = ({ title, value, icon: Icon }) => {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-2xl
        bg-white/70 backdrop-blur
        p-5
        shadow-[0_12px_30px_rgba(0,0,0,0.08)]
        hover:shadow-[0_20px_40px_rgba(124,58,237,0.25)]
        transition-all
      "
    >
      {/* Gradient glow */}
      <div className="absolute -top-16 -right-16 h-32 w-32 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-3xl" />

      <div className="relative z-10 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-1 text-2xl font-bold text-slate-900">
            {value}
          </p>
        </div>

        {Icon && (
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md">
            <Icon size={18} />
          </div>
        )}
      </div>
    </div>
  );
};

export default StatCard;
