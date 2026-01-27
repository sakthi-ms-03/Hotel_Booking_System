import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import { formatCurrency } from "@/admin/utils/formatCurrency";

const MOCK_PAYOUTS = [
  {
    _id: "p1",
    host: "Ravi Kumar",
    amount: 82000,
    status: "pending",
  },
  {
    _id: "p2",
    host: "Anita Sharma",
    amount: 146000,
    status: "completed",
  },
];

const Payouts = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payouts"
        subtitle="Process host payouts and settlements"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">Host</th>
              <th className="px-5 py-3 text-left">Amount</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {MOCK_PAYOUTS.map((payout) => (
              <tr
                key={payout._id}
                className="border-t hover:bg-rose-50/40 transition"
              >
                <td className="px-5 py-3 font-medium text-slate-900">
                  {payout.host}
                </td>
                <td className="px-5 py-3 font-semibold text-rose-600">
                  {formatCurrency(payout.amount)}
                </td>
                <td className="px-5 py-3">
                  <Badge
                    label={payout.status}
                    variant={
                      payout.status === "completed"
                        ? "success"
                        : "warning"
                    }
                  />
                </td>
                <td className="px-5 py-3 text-right">
                  <TableActions
                    onEdit={
                      payout.status === "pending"
                        ? () => console.log("Process payout", payout)
                        : null
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Payouts;
