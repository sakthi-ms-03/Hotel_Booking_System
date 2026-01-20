// src/components/cards/MessagesPanel.jsx

const messages = [
  {
    id: 1,
    name: "Suresh",
    message: "Need early check-in",
    time: "10:15 AM",
  },
  {
    id: 2,
    name: "Anita",
    message: "Room upgrade possible?",
    time: "11:30 AM",
  },
  {
    id: 3,
    name: "Rahul",
    message: "Payment issue",
    time: "12:10 PM",
  },
];

const MessagesPanel = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow h-full space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Messages</h3>
        <button className="text-sm text-indigo-500 hover:underline">
          View all
        </button>
      </div>

      <div className="space-y-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className="flex justify-between items-start border-b pb-3 last:border-b-0"
          >
            <div>
              <p className="font-medium">{m.name}</p>
              <p className="text-sm text-gray-500 truncate max-w-xs">
                {m.message}
              </p>
            </div>
            <span className="text-xs text-gray-400">{m.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessagesPanel;
