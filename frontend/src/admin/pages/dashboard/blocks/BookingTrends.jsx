import BookingChart from "@/admin/components/charts/BookingChart";

const BOOKING_DATA = [
  { label: "Mon", value: 32 },
  { label: "Tue", value: 45 },
  { label: "Wed", value: 41 },
  { label: "Thu", value: 58 },
  { label: "Fri", value: 63 },
  { label: "Sat", value: 70 },
];

const BookingTrends = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          Booking Trends
        </h3>
        <span className="text-xs text-slate-500">
          Weekly
        </span>
      </div>

      <BookingChart data={BOOKING_DATA} />
    </div>
  );
};

export default BookingTrends;
