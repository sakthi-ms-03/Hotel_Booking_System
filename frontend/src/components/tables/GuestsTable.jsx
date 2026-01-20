// src/components/tables/GuestsTable.jsx

import TableActions from "./TableActions";
import Badge from "@/components/common/Badge";

const GuestsTable = ({ guests, onView, onEdit, onBlock }) => {
  return (
    <div className="bg-white rounded-xl shadow overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 border-b">
          <tr>
            <th className="px-4 py-3 text-left font-medium">Guest</th>
            <th className="px-4 py-3 text-left font-medium">Email</th>
            <th className="px-4 py-3 text-left font-medium">Phone</th>
            <th className="px-4 py-3 text-left font-medium">Total Stays</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {guests.map((guest) => (
            <tr key={guest._id} className="hover:bg-gray-50">
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <img
                    src={guest.avatar || "/assets/images/avatar.png"}
                    alt={guest.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <span className="font-medium">{guest.name}</span>
                </div>
              </td>

              <td className="px-4 py-3">{guest.email}</td>
              <td className="px-4 py-3">{guest.phone}</td>
              <td className="px-4 py-3">{guest.totalStays}</td>

              <td className="px-4 py-3">
                <Badge
                  variant={guest.isActive ? "success" : "danger"}
                >
                  {guest.isActive ? "Active" : "Blocked"}
                </Badge>
              </td>

              <td className="px-4 py-3 text-right">
                <TableActions
                  onView={() => onView(guest)}
                  onEdit={() => onEdit(guest)}
                  onDelete={() => onBlock(guest)}
                />
              </td>
            </tr>
          ))}

          {guests.length === 0 && (
            <tr>
              <td
                colSpan="6"
                className="px-4 py-6 text-center text-gray-400"
              >
                No guests found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default GuestsTable;
