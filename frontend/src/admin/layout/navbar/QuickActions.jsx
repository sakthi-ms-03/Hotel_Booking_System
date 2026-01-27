import { FaPlus, FaHotel, FaUser } from "react-icons/fa";

const ACTIONS = [
  { icon: FaUser, label: "Add User" },
  { icon: FaHotel, label: "Add Hotel" },
];

const QuickActions = () => {
  return (
    <div className="flex items-center gap-2">
      {ACTIONS.map(({ icon: Icon, label }) => (
        <button
          key={label}
          className="
            flex items-center gap-2
            rounded-xl
            bg-gradient-to-r from-purple-600 to-pink-500
            px-4 py-2
            text-xs font-semibold text-white
            shadow-md
            hover:shadow-lg hover:scale-105
            transition
          "
        >
          <Icon size={12} />
          {label}
        </button>
      ))}
    </div>
  );
};

export default QuickActions;
