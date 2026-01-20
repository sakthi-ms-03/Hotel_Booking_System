import TableActions from "./TableActions";
import Badge from "@/components/common/Badge";
import { formatDate } from "@/utils/formatDate";
import { formatCurrency } from "@/utils/formatCurrency";

const BookingsTable = ({ bookings = [], onView, onCancel }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left">Guest</th>
            <th className="px-5 py-3 text-left">Hotel</th>
            <th className="px-5 py-3 text-left">Dates</th>
            <th className="px-5 py-3 text-left">Amount</th>
            <th className="px-5 py-3 text-left">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr
              key={booking._id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="px-5 py-3">{booking.user.name}</td>
              <td className="px-5 py-3">{booking.hotel.name}</td>
              <td className="px-5 py-3">
                {formatDate(booking.startDate)} –{" "}
                {formatDate(booking.endDate)}
              </td>
              <td className="px-5 py-3">
                {formatCurrency(booking.totalPrice)}
              </td>
              <td className="px-5 py-3">
                <Badge
                  label={booking.status}
                  variant={
                    booking.status === "confirmed"
                      ? "green"
                      : booking.status === "cancelled"
                      ? "red"
                      : "yellow"
                  }
                />
              </td>
              <td className="px-5 py-3 text-right">
                <TableActions
                  onView={() => onView(booking)}
                  onDelete={
                    booking.status !== "cancelled"
                      ? () => onCancel(booking)
                      : null
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BookingsTable;
