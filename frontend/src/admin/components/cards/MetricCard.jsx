import MiniSparkline from "@/admin/components/charts/MiniSparkline";

const MetricCard = ({
  title,
  value,
  trend = 12,
  data = [],
  positive = true,
}) => {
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
      {/* TOP GRADIENT STRIP */}
      <div className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500" />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-between">
        {/* LEFT SIDE */}
        <div>
          <p className="text-sm text-slate-500">{title}</p>

          <div className="mt-1 flex items-center gap-2">
            <h2 className="text-3xl font-bold text-slate-900">
              {value}
            </h2>
            <span
              className={`text-xs font-semibold ${
                positive ? "text-emerald-500" : "text-red-500"
              }`}
            >
              {positive ? "+" : "-"}
              {trend}%
            </span>
          </div>
        </div>

        {/* RIGHT SIDE – SPARKLINE */}
        <div className="w-24 h-12">
          <MiniSparkline data={data} positive={positive} />
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
