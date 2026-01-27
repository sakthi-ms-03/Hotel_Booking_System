import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";

const HotelDetails = ({ hotel, onClose }) => {
  if (!hotel) return null;

  return (
    <OverlayPanel open={!!hotel} title="Hotel Details" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {hotel.name}
          </h4>
          <p className="text-sm text-slate-500">{hotel.city}</p>
        </div>

        <div className="flex gap-2">
          <Badge
            label={hotel.isApproved ? "Approved" : "Pending"}
            variant={hotel.isApproved ? "success" : "warning"}
          />
          <Badge
            label={hotel.isActive ? "Active" : "Blocked"}
            variant={hotel.isActive ? "success" : "danger"}
          />
          <Badge
            label={`Owner: ${hotel.owner?.name}`}
            variant="info"
          />
        </div>

        <div className="pt-4 space-y-2">
          <button className="w-full rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
            Manage Rooms
          </button>
          <button className="w-full rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
            View Bookings
          </button>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default HotelDetails;
