import { motion } from "framer-motion";

const COLOR_MAP = {
  blue: {
    bg: "bg-gradient-to-br from-sky-500 to-blue-600",
    icon: "bg-white/20 text-white",
  },
  green: {
    bg: "bg-gradient-to-br from-emerald-500 to-green-600",
    icon: "bg-white/20 text-white",
  },
  orange: {
    bg: "bg-gradient-to-br from-amber-500 to-orange-500",
    icon: "bg-white/20 text-white",
  },
  red: {
    bg: "bg-gradient-to-br from-rose-500 to-red-600",
    icon: "bg-white/20 text-white",
  },
  purple: {
    bg: "bg-gradient-to-br from-indigo-500 to-violet-600",
    icon: "bg-white/20 text-white",
  },
};

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  trendLabel = "vs last month",
  color = "blue",
}) => {
  const theme = COLOR_MAP[color] || COLOR_MAP.blue;

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className={`relative overflow-hidden rounded-2xl shadow-lg p-6 text-white ${theme.bg}`}
    >
      {/* Soft Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />

      <div className="relative flex items-center justify-between">

        {/* Left Content */}
        <div>
          <p className="text-sm font-medium text-white/80">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-1 tracking-tight">
            {value}
          </h2>

          {trend !== undefined && (
            <p className="text-xs mt-2 text-white/80">
              {trend > 0 && "+"}
              {trend}%{" "}
              <span className="text-white/60">
                {trendLabel}
              </span>
            </p>
          )}
        </div>

        {/* Icon Bubble */}
        <div
          className={`h-12 w-12 flex items-center justify-center rounded-xl ${theme.icon}`}
        >
          <Icon size={22} />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
