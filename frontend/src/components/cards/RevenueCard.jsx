import { motion } from "framer-motion";
import { formatCurrency } from "@/utils/formatCurrency";

const RevenueCard = ({
  title,
  amount,
  subtitle,
  icon: Icon,
  highlight = false,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`rounded-xl shadow-sm border p-5 ${
        highlight
          ? "bg-emerald-600 text-white"
          : "bg-white text-slate-800"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm opacity-80">{title}</p>
        {Icon && <Icon size={20} />}
      </div>

      <h2 className="text-2xl font-semibold mt-3">
        {formatCurrency(amount)}
      </h2>

      {subtitle && (
        <p className="text-xs opacity-80 mt-1">{subtitle}</p>
      )}
    </motion.div>
  );
};

export default RevenueCard;
