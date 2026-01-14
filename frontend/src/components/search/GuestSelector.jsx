import { motion } from "framer-motion";

const GuestSelector = ({ guests, setGuests, onClose }) => {
  const handleChange = (type, operation) => {
    setGuests((prev) => ({
      ...prev,
      [type]:
        operation === "inc"
          ? prev[type] + 1
          : Math.max(0, prev[type] - 1),
    }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white shadow-2xl rounded-2xl p-5 w-64"
      onClick={(e) => e.stopPropagation()} // ✅ prevent close on click
    >
      {[
        { key: "adults", label: "Adults" },
        { key: "children", label: "Children" },
      ].map(({ key, label }) => (
        <div key={key} className="flex justify-between items-center py-3">
          <span className="font-medium">{label}</span>

          <div className="flex items-center gap-4">
            <button
              disabled={guests[key] <= 0}
              onClick={() => handleChange(key, "dec")}
              className="w-8 h-8 border rounded-full disabled:opacity-40"
            >
              −
            </button>

            <span className="w-4 text-center">{guests[key]}</span>

            <button
              onClick={() => handleChange(key, "inc")}
              className="w-8 h-8 border rounded-full"
            >
              +
            </button>
          </div>
        </div>
      ))}

      <div className="flex justify-end pt-3 border-t">
        <button
          onClick={onClose}
          className="text-sm font-semibold text-rose-500 hover:underline"
        >
          Done
        </button>
      </div>
    </motion.div>
  );
};

export default GuestSelector;
