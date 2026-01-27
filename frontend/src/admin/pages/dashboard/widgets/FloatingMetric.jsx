import { motion } from "framer-motion";

const FloatingMetric = ({ title, value, icon: Icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.25 }}
      className="fixed bottom-6 right-6 z-50 w-64 rounded-2xl bg-white border shadow-xl p-5"
    >
      <div className="flex items-center gap-3">
        {Icon && (
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
            <Icon size={18} />
          </div>
        )}

        <div>
          <p className="text-xs text-slate-500">{title}</p>
          <p className="text-xl font-bold text-slate-900">
            {value}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default FloatingMetric;
