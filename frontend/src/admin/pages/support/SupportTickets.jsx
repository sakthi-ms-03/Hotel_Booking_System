import { useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import TicketDetails from "./TicketDetails";

const MOCK_TICKETS = [
  {
    _id: "s1",
    subject: "Payment not reflected",
    user: "Arjun",
    priority: "high",
    status: "open",
    createdAt: "2026-02-12",
  },
  {
    _id: "s2",
    subject: "Unable to cancel booking",
    user: "Meera",
    priority: "medium",
    status: "resolved",
    createdAt: "2026-02-10",
  },
];

const SupportTickets = () => {
  const [activeTicket, setActiveTicket] = useState(null);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Tickets"
        subtitle="Manage user and host support requests"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">Subject</th>
              <th className="px-5 py-3 text-left">User</th>
              <th className="px-5 py-3 text-left">Priority</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-left">Created</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {MOCK_TICKETS.map((ticket) => (
              <tr
                key={ticket._id}
                className="border-t hover:bg-rose-50/40 transition"
              >
                <td className="px-5 py-3 font-medium text-slate-900">
                  {ticket.subject}
                </td>
                <td className="px-5 py-3">{ticket.user}</td>
                <td className="px-5 py-3">
                  <Badge
                    label={ticket.priority}
                    variant={
                      ticket.priority === "high"
                        ? "danger"
                        : ticket.priority === "medium"
                        ? "warning"
                        : "neutral"
                    }
                  />
                </td>
                <td className="px-5 py-3">
                  <Badge
                    label={ticket.status}
                    variant={
                      ticket.status === "resolved"
                        ? "success"
                        : "info"
                    }
                  />
                </td>
                <td className="px-5 py-3 text-slate-500">
                  {ticket.createdAt}
                </td>
                <td className="px-5 py-3 text-right">
                  <TableActions
                    onView={() => setActiveTicket(ticket)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* DETAILS DRAWER */}
      <TicketDetails
        ticket={activeTicket}
        onClose={() => setActiveTicket(null)}
      />
    </div>
  );
};

export default SupportTickets;
