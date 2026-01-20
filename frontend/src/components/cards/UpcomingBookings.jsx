// src/components/cards/UpcomingBookings.jsx

const bookings = [
  {
    id: 1,
    guest: "Arun Kumar",
    hotel: "Ocean Breeze Resort",
    date: "2026-01-20",
    nights: 2,
  },
  {
    id: 2,
    guest: "Meena Ravi",
    hotel: "Hill View Inn",
    date: "2026-01-22",
    nights: 3,
  },
  {
    id: 3,
    guest: "John Alex",
    hotel: "City Comfort",
    date: "2026-01-25",
    nights: 1,
  },
];

const UpcomingBookings = () => {
  return (
    <div className="bg-white rounded-xl p-5 shadow space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-lg">Upcoming Check-ins</h3>
        <button className="text-sm text-indigo-500 hover:underline">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {bookings.map((b) => (
          <div
            key={b.id}
            className="flex justify-between items-start border-b pb-3 last:border-b-0"
          >
            <div>
              <p className="font-medium">{b.guest}</p>
              <p className="text-sm text-gray-500">{b.hotel}</p>
              <p className="text-xs text-gray-400">
                {b.nights} nights stay
              </p>
            </div>
            <span className="text-sm font-medium text-gray-600">
              {b.date}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpcomingBookings;
