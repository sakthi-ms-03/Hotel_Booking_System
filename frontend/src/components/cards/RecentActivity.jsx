// src/components/cards/RecentActivity.jsx

const activities = [
  { id: 1, text: "New booking from Arjun", time: "5 min ago" },
  { id: 2, text: "Hotel approved by admin", time: "30 min ago" },
  { id: 3, text: "Payment received ₹12,000", time: "1 hour ago" },
  { id: 4, text: "New user registered", time: "2 hours ago" },
];

const RecentActivity = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow space-y-4">
      <h3 className="font-semibold text-lg">Recent Activity</h3>

      <ul className="space-y-3">
        {activities.map((a) => (
          <li
            key={a.id}
            className="flex justify-between items-center border-b pb-2 last:border-b-0"
          >
            <span className="text-sm">{a.text}</span>
            <span className="text-xs text-gray-400">{a.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
