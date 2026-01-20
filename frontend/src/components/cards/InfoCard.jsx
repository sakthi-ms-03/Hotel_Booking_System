import { motion } from "framer-motion";

const InfoCard = ({
  title,
  description,
  actionLabel,
  onAction,
  icon: Icon,
}) => {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 250, damping: 20 }}
      className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition"
    >
      <div className="flex items-start gap-4">

        {/* Icon */}
        {Icon && (
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Icon size={20} />
          </div>
        )}

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-slate-900">
            {title}
          </h3>

          <p className="text-sm text-slate-500 mt-1 leading-relaxed">
            {description}
          </p>

          {actionLabel && (
            <button
              onClick={onAction}
              className="mt-3 inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 transition"
            >
              {actionLabel}
              <span className="ml-1">→</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default InfoCard;
