import { useEffect, useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import API from "@/services/api";

const RoomsManagement = ({ hotelId }) => {
  const [rooms, setRooms] = useState({ active: [], inactive: [] });

  const loadRooms = async () => {
    try {
      const { data } = await API.get(
        `/admin/hotels/${hotelId}/rooms`
      );
      setRooms(data);
    } catch (err) {
      console.error("FETCH ROOMS ERROR", err);
    }
  };

  useEffect(() => {
    if (hotelId) loadRooms();
  }, [hotelId]);

  const allRooms = [...rooms.active, ...rooms.inactive];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rooms"
        subtitle="Manage hotel rooms and availability"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">Room</th>
              <th className="px-5 py-3 text-left">Capacity</th>
              <th className="px-5 py-3 text-left">Price / Night</th>
              <th className="px-5 py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {allRooms.map((room) => (
              <tr
                key={room._id}
                className="border-t hover:bg-rose-50/40 transition"
              >
                <td className="px-5 py-3 font-medium text-slate-900">
                  {room.title}
                </td>
                <td className="px-5 py-3">
                  {room.maxPeople} Guests
                </td>
                <td className="px-5 py-3 font-semibold text-rose-600">
                  ₹{room.price}
                </td>
                <td className="px-5 py-3">
                  <Badge
                    label={room.isActive ? "available" : "inactive"}
                    variant={
                      room.isActive ? "success" : "danger"
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RoomsManagement;
