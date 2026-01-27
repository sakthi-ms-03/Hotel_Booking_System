import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import SkeletonLoader from "@/admin/components/common/SkeletonLoader";

const HotelsTable = ({ hotels = [], loading, onView, onApprove, onDelete }) => {
  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-5">
        <SkeletonLoader rows={5} />
      </div>
    );
  }

  // 🔥 NORMALIZE HOTEL STATUS (NO UI CHANGE)
  const normalizedHotels = hotels.map((hotel) => {
    let status = "pending";

    if (hotel.isApproved) status = "approved";
    if (hotel.isApproved && hotel.isActive === false)
      status = "blocked";

    return {
      ...hotel,
      status,
    };
  });

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-rose-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left font-medium">Hotel</th>
            <th className="px-5 py-3 text-left font-medium">City</th>
            <th className="px-5 py-3 text-left font-medium">Owner</th>
            <th className="px-5 py-3 text-left font-medium">Status</th>
            <th className="px-5 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {normalizedHotels.map((hotel) => (
            <tr
              key={hotel._id}
              className="border-t hover:bg-rose-50/40 transition"
            >
              <td className="px-5 py-3 font-medium text-slate-900">
                {hotel.name}
              </td>
              <td className="px-5 py-3 text-slate-600">
                {hotel.city}
              </td>
              <td className="px-5 py-3 text-slate-600">
                {hotel.owner?.name || "-"}
              </td>
              <td className="px-5 py-3">
                <Badge
                  label={hotel.status}
                  variant={
                    hotel.status === "approved"
                      ? "success"
                      : hotel.status === "pending"
                      ? "warning"
                      : "danger"
                  }
                />
              </td>
              <td className="px-5 py-3 text-right">
                <TableActions
                  onView={() => onView?.(hotel)}
                  onEdit={
                    hotel.status === "pending"
                      ? () => onApprove?.(hotel)
                      : null
                  }
                  onDelete={() => onDelete?.(hotel)}
                />
              </td>
            </tr>
          ))}

          {!normalizedHotels.length && (
            <tr>
              <td
                colSpan={5}
                className="px-5 py-6 text-center text-slate-500"
              >
                No hotels found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HotelsTable;
