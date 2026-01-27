import { motion } from "framer-motion";

const HoverCard = ({ children, content }) => {
  return (
    <div className="relative group inline-block">
      {children}

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 0, y: 6 }}
        whileHover={{ opacity: 1, y: 0 }}
        className="absolute left-1/2 top-full z-40 mt-2 w-52 -translate-x-1/2 rounded-xl bg-white border shadow-lg p-4 pointer-events-none group-hover:pointer-events-auto"
      >
        <p className="text-sm text-slate-600">
          {content}
        </p>
      </motion.div>
    </div>
  );
};

export default HoverCard;
