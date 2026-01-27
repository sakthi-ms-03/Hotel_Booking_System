import ActivityTimeline from "@/admin/components/activity/ActivityTimeline";

const ACTIVITIES = [
  {
    text: "New booking created",
    time: "2 min ago",
    users: [{ name: "John", avatar: "https://i.pravatar.cc/40" }],
  },
  {
    text: "Hotel approved",
    time: "15 min ago",
    users: [{ name: "Admin", avatar: "https://i.pravatar.cc/41" }],
  },
  {
    text: "Payout processed",
    time: "1 hour ago",
  },
];

const RecentActivityPanel = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-white/70 backdrop-blur-xl
        p-8
        shadow-[0_30px_80px_rgba(0,0,0,0.12)]
      "
    >
      {/* Glow */}
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />

      <div className="relative z-10">
        <h3 className="text-sm font-semibold text-slate-900 mb-6">
          Recent Activity
        </h3>

        <ActivityTimeline activities={ACTIVITIES} />
      </div>
    </div>
  );
};

export default RecentActivityPanel;
