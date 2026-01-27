import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";

import {
  blockUser,
  promoteUserToHost,
} from "@/services/admin.service";

const UserDetailsDrawer = ({ user, onClose, onUpdated }) => {
  if (!user) return null;

  const handleBlock = async () => {
    await blockUser(user._id);
    onUpdated();
    onClose();
  };

  const handlePromote = async () => {
    await promoteUserToHost(user._id);
    onUpdated();
    onClose();
  };

  return (
    <OverlayPanel open={!!user} title="User Details" onClose={onClose}>
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {user.name}
          </h4>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>

        <div className="flex gap-2">
          <Badge label={user.role} variant="info" />
          <Badge
            label={user.isActive ? "Active" : "Blocked"}
            variant={user.isActive ? "success" : "danger"}
          />
        </div>

        <div className="pt-4 space-y-2">
          {user.role === "user" && (
            <button
              onClick={handlePromote}
              className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition"
            >
              Promote to Host
            </button>
          )}

          <button
            onClick={handleBlock}
            className="w-full rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition"
          >
            {user.isActive ? "Block User" : "Unblock User"}
          </button>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default UserDetailsDrawer;
