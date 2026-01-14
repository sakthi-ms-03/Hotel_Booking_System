import { DateRange } from "react-date-range";
import { motion } from "framer-motion";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

const DatePicker = ({ dates, setDates, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white shadow-2xl rounded-2xl overflow-hidden"
    >
      <DateRange
        editableDateInputs
        onChange={(item) => setDates([item.selection])}
        moveRangeOnFirstSelection={false}
        ranges={dates}
        minDate={new Date()}
        rangeColors={["#f43f5e"]}
      />

      <div className="flex justify-end px-4 py-3 border-t">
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

export default DatePicker;
