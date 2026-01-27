import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";

import {
  approveHotel,
  blockHotel,
} from "@/services/admin.service";

const HotelApproval = ({ hotel, onClose, onUpdated }) => {
  if (!hotel) return null;

  const handleApprove = async () => {
    await approveHotel(hotel._id);
    onUpdated();
    onClose();
  };

  const handleReject = async () => {
    await blockHotel(hotel._id);
    onUpdated();
    onClose();
  };

  return (
    <OverlayPanel open={!!hotel} title="Hotel Approval" onClose={onClose}>
      <div className="space-y-5">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {hotel.name}
          </h4>
          <p className="text-sm text-slate-500">
            {hotel.city} • Owner: {hotel.owner?.name}
          </p>
        </div>

        <Badge label="Pending Approval" variant="warning" />

        <div className="space-y-3 pt-2">
          <button
            onClick={handleApprove}
            className="w-full rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition"
          >
            Approve Hotel
          </button>

          <button
            onClick={handleReject}
            className="w-full rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
          >
            Reject Hotel
          </button>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default HotelApproval;
