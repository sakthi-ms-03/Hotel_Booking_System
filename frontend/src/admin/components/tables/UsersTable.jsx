import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import SkeletonLoader from "@/admin/components/common/SkeletonLoader";

const UsersTable = ({ users = [], loading, onView, onEdit, onDelete }) => {
  if (loading) {
    return (
      <div className="rounded-xl border bg-white p-5">
        <SkeletonLoader rows={5} />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-rose-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left font-medium">User</th>
            <th className="px-5 py-3 text-left font-medium">Email</th>
            <th className="px-5 py-3 text-left font-medium">Role</th>
            <th className="px-5 py-3 text-left font-medium">Status</th>
            <th className="px-5 py-3 text-right font-medium">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="border-t hover:bg-rose-50/40 transition"
            >
              <td className="px-5 py-3 font-medium text-slate-900">
                {user.name}
              </td>
              <td className="px-5 py-3 text-slate-600">
                {user.email}
              </td>
              <td className="px-5 py-3">
                <Badge
                  label={user.role}
                  variant={user.role === "admin" ? "info" : "neutral"}
                />
              </td>
              <td className="px-5 py-3">
                <Badge
                  label={user.isActive ? "Active" : "Blocked"}
                  variant={user.isActive ? "success" : "danger"}
                />
              </td>
              <td className="px-5 py-3 text-right">
                <TableActions
                  onView={() => onView?.(user)}
                  onEdit={() => onEdit?.(user)}
                  onDelete={() => onDelete?.(user)}
                />
              </td>
            </tr>
          ))}

          {!users.length && (
            <tr>
              <td
                colSpan={5}
                className="px-5 py-6 text-center text-slate-500"
              >
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
