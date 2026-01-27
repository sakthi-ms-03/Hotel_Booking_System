import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/admin/components/common/PageHeader";
import HotelsTable from "@/admin/components/tables/HotelsTable";
import HotelDetails from "./HotelDetails";

import {
  fetchAllHotels,
  deleteHotel,
} from "@/services/admin.service";

const HotelsManagement = () => {
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const loadHotels = async () => {
    try {
      setLoading(true);
      const { data } = await fetchAllHotels();
      setHotels(data);
    } catch (err) {
      console.error("FETCH HOTELS ERROR", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, []);

  const handleDelete = async (hotel) => {
    if (!window.confirm("Delete this hotel permanently?")) return;
    await deleteHotel(hotel._id);
    loadHotels();
  };

  return (
    <div className="space-y-6">
      {/* ✅ HEADER WITH ACTION BUTTON (LIKE BOOKINGS PAGE) */}
      <div className="flex items-center justify-between">
        <PageHeader
          title="Hotels"
          subtitle="Manage hotels and listings"
        />

        <button
          onClick={() => navigate("/admin/hotels/approvals")}
          className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 transition"
        >
          Approval Requests
        </button>
      </div>

      <HotelsTable
        hotels={hotels}
        loading={loading}
        onView={setSelectedHotel}
        onDelete={handleDelete}
      />

      <HotelDetails
        hotel={selectedHotel}
        onClose={() => setSelectedHotel(null)}
      />
    </div>
  );
};

export default HotelsManagement;
