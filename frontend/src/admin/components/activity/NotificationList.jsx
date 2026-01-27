const NotificationList = ({ notifications = [] }) => {
  return (
    <div className="space-y-3">
      {notifications.map((item, index) => (
        <div
          key={index}
          className="
            flex gap-3
            rounded-xl
            bg-white/70 backdrop-blur
            p-3
            shadow-sm
            hover:shadow-md
            transition
          "
        >
          {/* ICON */}
          <div
            className="
              h-9 w-9 rounded-xl
              bg-gradient-to-br from-purple-600 to-pink-500
              text-white
              flex items-center justify-center
              text-sm
              shadow-md
            "
          >
            {item.icon}
          </div>

          {/* TEXT */}
          <div className="flex-1">
            <p className="text-sm text-slate-800">
              {item.text}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              {item.time}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default NotificationList;
