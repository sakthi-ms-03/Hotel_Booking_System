// src/components/cards/BookingProgressCard.jsx

const BookingProgressCard = () => {
  const total = 1200;
  const completed = 620;
  const active = 465;
  const cancelled = 115;

  const percent = (v) => Math.round((v / total) * 100);

  return (
    <div className="bg-white rounded-xl p-6 shadow space-y-6">
      <h3 className="font-semibold text-lg">Booking Progress</h3>

      <div>
        <p className="text-sm text-gray-500">Total Bookings</p>
        <p className="text-3xl font-bold">{total}</p>
      </div>

      <div className="space-y-4">
        {/* COMPLETED */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Completed</span>
            <span>{completed}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-green-500 rounded"
              style={{ width: `${percent(completed)}%` }}
            />
          </div>
        </div>

        {/* ACTIVE */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Active</span>
            <span>{active}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-blue-500 rounded"
              style={{ width: `${percent(active)}%` }}
            />
          </div>
        </div>

        {/* CANCELLED */}
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Cancelled</span>
            <span>{cancelled}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-red-500 rounded"
              style={{ width: `${percent(cancelled)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingProgressCard;
