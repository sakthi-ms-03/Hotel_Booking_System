import RadialProgress from "@/admin/components/progress/RadialProgress";

const ProgressStatCard = ({ title, value, label }) => {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-3xl
        bg-white/80 backdrop-blur-xl
        p-6
        shadow-[0_20px_45px_rgba(0,0,0,0.12)]
        hover:-translate-y-1
        hover:shadow-[0_30px_70px_rgba(124,58,237,0.35)]
        transition-all
      "
    >
      {/* GRADIENT GLOW */}
      <div className="absolute -left-20 -top-20 h-48 w-48 rounded-full bg-gradient-to-br from-purple-500/30 to-pink-500/30 blur-3xl" />

      <div className="relative z-10 flex items-center gap-8">
        {/* RADIAL */}
        <div className="relative">
          <RadialProgress
            value={value}
            gradient={["#7C3AED", "#EC4899"]}
            size={96}
            strokeWidth={10}
          />

          {/* INNER LABEL */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-sm font-bold text-slate-800">
              {value}%
            </span>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1">
          <p className="text-xs uppercase tracking-wide text-slate-500">
            {title}
          </p>
          <p className="mt-1 text-xl font-semibold text-slate-900">
            {label}
          </p>

          {/* PROGRESS BAR */}
          <div className="mt-4 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-500"
              style={{ width: `${value}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressStatCard;
