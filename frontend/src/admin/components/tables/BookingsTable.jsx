import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import SkeletonLoader from "@/admin/components/common/SkeletonLoader";
import { formatCurrency } from "@/admin/utils/formatCurrency";
import { formatDate } from "@/admin/utils/formatDate";

const BookingsTable = ({
  bookings = [],
  loading,
  onView,
  onCancel,
}) => {
  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-5">
        <SkeletonLoader rows={5} />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-rose-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left font-medium">Guest</th>
            <th className="px-5 py-3 text-left font-medium">Hotel</th>
            <th className="px-5 py-3 text-left font-medium">Dates</th>
            <th className="px-5 py-3 text-left font-medium">Amount</th>
            <th className="px-5 py-3 text-left font-medium">Status</th>
            <th className="px-5 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {bookings.map((booking) => (
            <tr
              key={booking._id}
              className="border-t hover:bg-rose-50/40 transition"
            >
              <td className="px-5 py-3 font-medium text-slate-900">
                {booking.user?.name || "-"}
              </td>

              <td className="px-5 py-3 text-slate-600">
                {booking.hotel?.name || "-"}
              </td>

              <td className="px-5 py-3 text-slate-600">
                {booking.startDate && booking.endDate
                  ? `${formatDate(booking.startDate)} – ${formatDate(
                      booking.endDate
                    )}`
                  : "—"}
              </td>

              <td className="px-5 py-3 font-semibold text-rose-600">
                {formatCurrency(booking.totalPrice)}
              </td>

              <td className="px-5 py-3">
                <Badge
                  label={booking.status}
                  variant={
                    booking.status === "confirmed"
                      ? "success"
                      : booking.status === "cancelled"
                      ? "danger"
                      : "warning"
                  }
                />
              </td>

              <td className="px-5 py-3 text-right">
                <TableActions
                  onView={() => onView?.(booking)}
                  onDelete={
                    booking.status !== "cancelled"
                      ? () => onCancel?.(booking)
                      : null
                  }
                />
              </td>
            </tr>
          ))}

          {!bookings.length && (
            <tr>
              <td
                colSpan={6}
                className="px-5 py-6 text-center text-slate-500"
              >
                No bookings found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default BookingsTable;
