import { FaSearch } from "react-icons/fa";

const GlobalSearch = () => {
  return (
    <div className="relative w-[360px]">
      <FaSearch
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        size={14}
      />
      <input
        type="text"
        placeholder="Search users, hotels, bookings..."
        className="
          w-full rounded-2xl
          bg-white/80 backdrop-blur
          pl-11 pr-4 py-2.5
          text-sm
          text-slate-700
          placeholder-slate-400
          shadow-[0_10px_30px_rgba(0,0,0,0.06)]
          focus:outline-none
          focus:ring-2 focus:ring-purple-500/30
        "
      />
    </div>
  );
};

export default GlobalSearch;
