import { FaBell } from "react-icons/fa";

const Notifications = () => {
  return (
    <button className="relative p-2 rounded-full hover:bg-slate-100 transition">
      <FaBell className="text-slate-600" size={18} />

      {/* Notification dot */}
      <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full" />
    </button>
  );
};

export default Notifications;
