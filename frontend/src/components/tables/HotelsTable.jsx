import TableActions from "./TableActions";
import Badge from "@/components/common/Badge";

const HotelsTable = ({ hotels = [], onEdit, onDelete, onView }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left">Hotel</th>
            <th className="px-5 py-3 text-left">City</th>
            <th className="px-5 py-3 text-left">Status</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {hotels.map((hotel) => (
            <tr
              key={hotel._id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="px-5 py-3 font-medium text-slate-800">
                {hotel.name}
              </td>
              <td className="px-5 py-3">{hotel.city}</td>
              <td className="px-5 py-3">
                <Badge
                  label={hotel.isActive ? "Active" : "Inactive"}
                  variant={hotel.isActive ? "green" : "red"}
                />
              </td>
              <td className="px-5 py-3 text-right">
                <TableActions
                  onView={() => onView(hotel)}
                  onEdit={() => onEdit(hotel)}
                  onDelete={() => onDelete(hotel)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default HotelsTable;
