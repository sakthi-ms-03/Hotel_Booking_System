// src/components/tables/RoomsTable.jsx

import TableActions from "./TableActions";
import Badge from "@/components/common/Badge";

const RoomsTable = ({ rooms, onView, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Room No</th>
            <th className="px-4 py-3 text-left font-medium">Type</th>
            <th className="px-4 py-3 text-left font-medium">Capacity</th>
            <th className="px-4 py-3 text-left font-medium">Price / Night</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {rooms.map((room) => (
            <tr key={room._id} className="hover:bg-gray-50">
              <td className="px-4 py-3 font-medium">{room.number}</td>
              <td className="px-4 py-3">{room.type}</td>
              <td className="px-4 py-3">{room.capacity} guests</td>
              <td className="px-4 py-3">₹{room.price}</td>
              <td className="px-4 py-3">
                <Badge
                  variant={
                    room.status === "available"
                      ? "success"
                      : room.status === "booked"
                      ? "warning"
                      : "danger"
                  }
                >
                  {room.status}
                </Badge>
              </td>
              <td className="px-4 py-3 text-right">
                <TableActions
                  onView={() => onView(room)}
                  onEdit={() => onEdit(room)}
                  onDelete={() => onDelete(room)}
                />
              </td>
            </tr>
          ))}

          {rooms.length === 0 && (
            <tr>
              <td
                colSpan="6"
                className="px-4 py-6 text-center text-gray-400"
              >
                No rooms found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default RoomsTable;
