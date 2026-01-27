const MessagePreview = ({
  avatar,
  name,
  message,
  time,
  unread = false,
}) => {
  return (
    <div
      className={`
        flex items-center gap-4
        rounded-2xl
        p-4
        transition
        ${
          unread
            ? "bg-gradient-to-r from-purple-50 to-pink-50"
            : "bg-white/70 backdrop-blur"
        }
        hover:shadow-md
      `}
    >
      <img
        src={avatar}
        alt={name}
        className="h-10 w-10 rounded-full object-cover"
      />

      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">
            {name}
          </p>
          <span className="text-xs text-slate-500">
            {time}
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-600 line-clamp-1">
          {message}
        </p>
      </div>

      {unread && (
        <span className="h-2 w-2 rounded-full bg-pink-500" />
      )}
    </div>
  );
};

export default MessagePreview;
