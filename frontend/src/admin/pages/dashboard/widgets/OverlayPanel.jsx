import { motion, AnimatePresence } from "framer-motion";
import { FaTimes } from "react-icons/fa";

const OverlayPanel = ({ open, title, onClose, children }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/30"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* PANEL */}
          <motion.aside
            className="fixed right-0 top-0 z-50 h-full w-[420px] bg-white shadow-xl flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between border-b px-5 py-4">
              <h3 className="text-sm font-semibold text-slate-900">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="rounded-lg p-2 hover:bg-slate-100 transition"
              >
                <FaTimes size={14} />
              </button>
            </div>

            {/* CONTENT */}
            <div className="flex-1 overflow-y-auto p-5">
              {children}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default OverlayPanel;
