import { format } from "date-fns";
import { cancelBooking } from "../../services/booking.service";
import { useState } from "react";

const statusStyles = {
  pending: "bg-yellow-100 text-yellow-700",
  accepted: "bg-blue-100 text-blue-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-red-100 text-red-700",
  "checked-in": "bg-green-100 text-green-700",
  "checked-out": "bg-gray-100 text-gray-700",
};

const BookingItem = ({ booking, refresh }) => {
  if (!booking) return null;

  const {
    _id,
    hotel,
    room,
    roomNumber,
    checkInDate,
    checkOutDate,
    totalPrice,
    status,
  } = booking;

  const [loading, setLoading] = useState(false);

  const handleCancel = async () => {
    if (!window.confirm("Are you sure you want to cancel this booking?"))
      return;

    try {
      setLoading(true);
      await cancelBooking(_id);
      refresh(); // 🔁 reload bookings
    } catch (err) {
      alert("Failed to cancel booking");
    } finally {
      setLoading(false);
    }
  };

  const canCancel = status === "pending" || status === "accepted";

  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-md transition space-y-2">
      <h2 className="text-lg font-semibold text-gray-900">
        {hotel?.name || "Hotel"}
      </h2>

      <p className="text-sm text-gray-600">
        <span className="font-medium">Room:</span>{" "}
        {room?.title || "—"}
        {roomNumber && (
          <span className="text-gray-500"> (No. {roomNumber})</span>
        )}
      </p>

      <p className="text-sm text-gray-600">
        <span className="font-medium">Dates:</span>{" "}
        {format(new Date(checkInDate), "dd MMM yyyy")} →{" "}
        {format(new Date(checkOutDate), "dd MMM yyyy")}
      </p>

      <p className="text-lg font-semibold text-rose-500">
        ₹{totalPrice}
      </p>

      <div className="flex items-center justify-between">
        <span
          className={`inline-block px-3 py-1 text-xs font-semibold rounded-full capitalize ${
            statusStyles[status]
          }`}
        >
          {status.replace("-", " ")}
        </span>

        {canCancel && (
          <button
            onClick={handleCancel}
            disabled={loading}
            className="text-sm px-4 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 disabled:opacity-50"
          >
            {loading ? "Cancelling..." : "Cancel Booking"}
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingItem;
