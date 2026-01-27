import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";
import { promoteUserToHost } from "@/services/admin.service";

const HostApproval = ({ host, onClose }) => {
  if (!host) return null;

  const handleApprove = async () => {
    try {
      await promoteUserToHost(host._id);
      onClose();
    } catch (err) {
      console.error("APPROVE HOST ERROR", err);
    }
  };

  return (
    <OverlayPanel
      open={!!host}
      title="Host Verification"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {host.name}
          </h4>
          <p className="text-sm text-slate-500">{host.email}</p>
        </div>

        <Badge label="Pending Verification" variant="warning" />

        <div className="space-y-3">
          <button
            onClick={handleApprove}
            className="w-full rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition"
          >
            Approve Host
          </button>

          <button
            onClick={onClose}
            className="w-full rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
          >
            Reject Application
          </button>
        </div>
      </div>
    </OverlayPanel>
  );
};

export default HostApproval;
