const USERS = [
  {
    name: "John Doe",
    email: "john@example.com",
    avatar: "https://i.pravatar.cc/40",
  },
  {
    name: "Sarah Lee",
    email: "sarah@example.com",
    avatar: "https://i.pravatar.cc/41",
  },
  {
    name: "Michael Chen",
    email: "michael@example.com",
    avatar: "https://i.pravatar.cc/42",
  },
];

const RecentUsers = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-white/70 backdrop-blur-xl
        p-6
        shadow-[0_25px_60px_rgba(0,0,0,0.12)]
      "
    >
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Recent Users
      </h3>

      <div className="space-y-4">
        {USERS.map((user) => (
          <div
            key={user.email}
            className="flex items-center gap-3"
          >
            <img
              src={user.avatar}
              alt={user.name}
              className="h-9 w-9 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-medium text-slate-800">
                {user.name}
              </p>
              <p className="text-xs text-slate-500">
                {user.email}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentUsers;
