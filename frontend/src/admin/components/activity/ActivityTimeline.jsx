import AvatarStack from "./AvatarStack";

const ActivityTimeline = ({ activities = [] }) => {
  return (
    <div className="space-y-6">
      {activities.map((item, index) => (
        <div key={index} className="relative flex gap-4">
          {/* TIMELINE LINE */}
          {index !== activities.length - 1 && (
            <span className="absolute left-4 top-10 h-full w-px bg-gradient-to-b from-purple-200 to-transparent" />
          )}

          {/* DOT */}
          <div className="relative z-10 h-8 w-8 rounded-full bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center shadow-md">
            {item.icon}
          </div>

          {/* CONTENT */}
          <div
            className="
              flex-1
              rounded-2xl
              bg-white/70 backdrop-blur
              p-4
              shadow-[0_10px_25px_rgba(0,0,0,0.08)]
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-800">
                {item.text}
              </p>
              <span className="text-xs text-slate-500">
                {item.time}
              </span>
            </div>

            {item.users && (
              <div className="mt-3">
                <AvatarStack users={item.users} />
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ActivityTimeline;
