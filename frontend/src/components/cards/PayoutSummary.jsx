// src/components/cards/PayoutSummary.jsx

import { FaMoneyBillWave, FaClock, FaCheckCircle } from "react-icons/fa";

const PayoutSummary = () => {
  const payouts = {
    totalEarnings: 420000,
    paid: 350000,
    pending: 70000,
    lastPayoutDate: "2026-01-10",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-3">
        <FaMoneyBillWave className="text-2xl text-emerald-500" />
        <h3 className="text-lg font-semibold">Payout Summary</h3>
      </div>

      {/* TOTAL */}
      <div className="bg-emerald-50 p-4 rounded-lg">
        <p className="text-sm text-gray-500">Total Earnings</p>
        <p className="text-3xl font-bold text-emerald-600">
          ₹{payouts.totalEarnings.toLocaleString()}
        </p>
      </div>

      {/* BREAKDOWN */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* PAID */}
        <div className="p-4 border rounded-lg flex items-center gap-4">
          <FaCheckCircle className="text-green-500 text-xl" />
          <div>
            <p className="text-sm text-gray-500">Paid</p>
            <p className="text-xl font-semibold text-green-600">
              ₹{payouts.paid.toLocaleString()}
            </p>
          </div>
        </div>

        {/* PENDING */}
        <div className="p-4 border rounded-lg flex items-center gap-4">
          <FaClock className="text-amber-500 text-xl" />
          <div>
            <p className="text-sm text-gray-500">Pending</p>
            <p className="text-xl font-semibold text-amber-600">
              ₹{payouts.pending.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* LAST PAYOUT */}
      <div className="text-sm text-gray-500 border-t pt-3">
        Last payout processed on{" "}
        <span className="font-medium text-gray-700">
          {payouts.lastPayoutDate}
        </span>
      </div>

      {/* ACTION */}
      <button className="w-full mt-2 bg-emerald-500 text-white py-2 rounded-lg hover:bg-emerald-600">
        View Payout History
      </button>
    </div>
  );
};

export default PayoutSummary;
