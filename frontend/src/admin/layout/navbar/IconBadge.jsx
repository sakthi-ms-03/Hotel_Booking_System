const IconBadge = ({ icon: Icon, count }) => {
  return (
    <button
      className="
        relative h-10 w-10
        rounded-xl
        bg-white/70 backdrop-blur
        shadow-md
        flex items-center justify-center
        hover:scale-105 transition
      "
    >
      <Icon size={16} className="text-slate-600" />

      {count > 0 && (
        <span
          className="
            absolute -top-1 -right-1
            h-5 min-w-[20px]
            rounded-full
            bg-gradient-to-r from-purple-600 to-pink-500
            px-1
            text-[10px] font-bold text-white
            flex items-center justify-center
          "
        >
          {count}
        </span>
      )}
    </button>
  );
};

export default IconBadge;
