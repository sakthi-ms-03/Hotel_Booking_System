import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import { formatCurrency } from "@/admin/utils/formatCurrency";

const MOCK_TRANSACTIONS = [
  {
    _id: "t1",
    ref: "TXN_90123",
    user: "Arjun",
    amount: 12000,
    method: "UPI",
    status: "success",
  },
  {
    _id: "t2",
    ref: "TXN_90124",
    user: "Meera",
    amount: 6800,
    method: "Card",
    status: "failed",
  },
];

const Transactions = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        subtitle="Complete payment transaction history"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">Reference</th>
              <th className="px-5 py-3 text-left">User</th>
              <th className="px-5 py-3 text-left">Amount</th>
              <th className="px-5 py-3 text-left">Method</th>
              <th className="px-5 py-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {MOCK_TRANSACTIONS.map((txn) => (
              <tr
                key={txn._id}
                className="border-t hover:bg-rose-50/40 transition"
              >
                <td className="px-5 py-3 font-mono text-xs">
                  {txn.ref}
                </td>
                <td className="px-5 py-3">{txn.user}</td>
                <td className="px-5 py-3 font-semibold text-rose-600">
                  {formatCurrency(txn.amount)}
                </td>
                <td className="px-5 py-3">{txn.method}</td>
                <td className="px-5 py-3">
                  <Badge
                    label={txn.status}
                    variant={
                      txn.status === "success"
                        ? "success"
                        : "danger"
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

export default Transactions;
