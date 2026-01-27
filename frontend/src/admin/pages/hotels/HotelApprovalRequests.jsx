import { useEffect, useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import HotelsTable from "@/admin/components/tables/HotelsTable";
import HotelApproval from "./HotelApproval";

import { fetchAllHotels } from "@/services/admin.service";

const HotelApprovalRequests = () => {
  const [hotels, setHotels] = useState([]);
  const [approvalHotel, setApprovalHotel] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadHotels = async () => {
    try {
      setLoading(true);
      const { data } = await fetchAllHotels();

      // 🔥 Only pending approvals
      const pendingHotels = data.filter(
        (hotel) => !hotel.isApproved
      );

      setHotels(pendingHotels);
    } catch (err) {
      console.error("FETCH HOTEL APPROVAL REQUESTS ERROR", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  return (
    <div className="space-y-6">
      {/* HEADER WITH ACTION BUTTON (LIKE CANCELLATION REQUESTS) */}
      <div className="flex items-center justify-between">
        <PageHeader
          title="Hotel Approval Requests"
          subtitle="Review and approve pending hotels"
        />

        <button
          onClick={loadHotels}
          className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 transition"
        >
          Refresh Requests
        </button>
      </div>

      {/* APPROVAL TABLE */}
      <HotelsTable
        hotels={hotels}
        loading={loading}
        onApprove={setApprovalHotel}
      />

      {/* APPROVAL OVERLAY */}
      <HotelApproval
        hotel={approvalHotel}
        onClose={() => setApprovalHotel(null)}
        onUpdated={loadHotels}
      />
    </div>
  );
};

export default HotelApprovalRequests;
