import { useEffect, useState } from "react";
import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";
import {
  fetchHotelsByHost,
  approveHotel,
} from "@/services/admin.service";

const HostDetails = ({ host, onClose, onBlock }) => {
  const [hotels, setHotels] = useState([]);

  useEffect(() => {
    if (host) {
      loadHotels();
    }
  }, [host]);

  const loadHotels = async () => {
    try {
      const { data } = await fetchHotelsByHost(host._id);
      setHotels(data);
    } catch (err) {
      console.error("FETCH HOST HOTELS ERROR", err);
    }
  };

  const handleApproveHotel = async (hotelId) => {
    try {
      await approveHotel(hotelId);
      loadHotels();
    } catch (err) {
      console.error("APPROVE HOTEL ERROR", err);
    }
  };

  if (!host) return null;

  return (
    <OverlayPanel
      open={!!host}
      title="Host Details"
      onClose={onClose}
    >
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {host.name}
          </h4>
          <p className="text-sm text-slate-500">{host.email}</p>
        </div>

        <div className="flex gap-2">
          <Badge label={`${hotels.length} Hotels`} variant="info" />
          <Badge
            label={host.status}
            variant={
              host.status === "approved"
                ? "success"
                : "warning"
            }
          />
          <Badge
            label={host.isActive ? "Active" : "Blocked"}
            variant={host.isActive ? "success" : "danger"}
          />
        </div>

        {/* ===== HOTEL LIST ===== */}
        <div className="pt-3 space-y-2">
          {hotels.map((hotel) => (
            <div
              key={hotel._id}
              className="flex items-center justify-between rounded-lg border px-3 py-2"
            >
              <div>
                <p className="text-sm font-medium">
                  {hotel.name}
                </p>
                <Badge
                  label={
                    hotel.isApproved ? "Approved" : "Pending"
                  }
                  variant={
                    hotel.isApproved ? "success" : "warning"
                  }
                />
              </div>

              {!hotel.isApproved && (
                <button
                  onClick={() =>
                    handleApproveHotel(hotel._id)
                  }
                  className="text-xs rounded-md bg-rose-600 px-3 py-1 text-white hover:bg-rose-700"
                >
                  Approve
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="pt-4 space-y-2">
          <button
            onClick={() => onBlock(host._id)}
            className="w-full rounded-lg border px-4 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            {host.isActive ? "Suspend Host" : "Unblock Host"}
          </button>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default HostDetails;
