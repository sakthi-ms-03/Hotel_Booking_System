import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";
import { formatCurrency } from "@/admin/utils/formatCurrency";

const BookingDetails = ({ booking, onClose }) => {
  if (!booking) return null;

  return (
    <OverlayPanel
      open={!!booking}
      title="Booking Details"
      onClose={onClose}
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {booking.hotel?.name}
          </h4>
          <p className="text-sm text-slate-500">
            Guest: {booking.user?.name}
          </p>
        </div>

        <div className="flex gap-2">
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
        </div>

        <div className="rounded-xl bg-slate-50 p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Check-in</span>
            <span>{booking.startDate}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Check-out</span>
            <span>{booking.endDate}</span>
          </div>
          <div className="flex justify-between text-sm font-semibold">
            <span>Total</span>
            <span className="text-rose-600">
              {formatCurrency(booking.totalPrice)}
            </span>
          </div>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default BookingDetails;
