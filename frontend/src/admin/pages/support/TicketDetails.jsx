import OverlayPanel from "@/admin/pages/dashboard/widgets/OverlayPanel";
import Badge from "@/admin/components/common/Badge";

const TicketDetails = ({ ticket, onClose }) => {
  if (!ticket) return null;

  return (
    <OverlayPanel
      open={!!ticket}
      title="Ticket Details"
      onClose={onClose}
    >
      <div className="space-y-5">
        <div>
          <h4 className="text-lg font-semibold text-slate-900">
            {ticket.subject}
          </h4>
          <p className="text-sm text-slate-500">
            Submitted by {ticket.user}
          </p>
        </div>

        <div className="flex gap-2">
          <Badge label={ticket.priority} variant="warning" />
          <Badge
            label={ticket.status}
            variant={
              ticket.status === "resolved"
                ? "success"
                : "info"
            }
          />
        </div>

        {/* MESSAGE */}
        <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-700">
          User is facing an issue related to booking/payment.  
          (This will come from backend conversation thread.)
        </div>

        {/* ADMIN RESPONSE */}
        {ticket.status !== "resolved" && (
          <>
            <textarea
              rows={3}
              placeholder="Type your response..."
              className="w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
            />

            <div className="flex gap-2">
              <button className="flex-1 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700 transition">
                Send Reply
              </button>
              <button className="flex-1 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
                Mark as Resolved
              </button>
            </div>
          </>
        )}
      </div>
    </OverlayPanel>
  );
};

export default TicketDetails;
