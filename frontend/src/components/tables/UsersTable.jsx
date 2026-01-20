import TableActions from "./TableActions";
import { formatDate } from "@/utils/formatDate";
import Badge from "@/components/common/Badge";

const UsersTable = ({ users = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="px-5 py-3 text-left">User</th>
            <th className="px-5 py-3 text-left">Email</th>
            <th className="px-5 py-3 text-left">Role</th>
            <th className="px-5 py-3 text-left">Joined</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="border-t hover:bg-slate-50 transition"
            >
              <td className="px-5 py-3 font-medium text-slate-800">
                {user.name}
              </td>
              <td className="px-5 py-3">{user.email}</td>
              <td className="px-5 py-3">
                <Badge
                  label={user.role}
                  variant={user.role === "admin" ? "purple" : "blue"}
                />
              </td>
              <td className="px-5 py-3">
                {formatDate(user.createdAt)}
              </td>
              <td className="px-5 py-3 text-right">
                <TableActions
                  onEdit={() => onEdit(user)}
                  onDelete={() => onDelete(user)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;
