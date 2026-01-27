import PageHeader from "@/admin/components/common/PageHeader";
import StatCard from "@/admin/components/cards/StatCard";
import RevenueChart from "@/admin/components/charts/RevenueChart";
import { FaMoneyBillWave, FaWallet, FaReceipt } from "react-icons/fa";

const MOCK_REVENUE = [
  { label: "Jan", value: 420000 },
  { label: "Feb", value: 510000 },
  { label: "Mar", value: 610000 },
  { label: "Apr", value: 580000 },
];

const Payments = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payments"
        subtitle="Monitor platform revenue and transactions"
      />

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Total Revenue"
          value="₹21.1L"
          icon={FaMoneyBillWave}
          trend="12%"
          positive
        />
        <StatCard
          title="Pending Payouts"
          value="₹3.4L"
          icon={FaWallet}
          trend="5%"
        />
        <StatCard
          title="Transactions"
          value="1,248"
          icon={FaReceipt}
          trend="8%"
          positive
        />
      </div>

      {/* REVENUE CHART */}
      <div className="rounded-2xl bg-white border p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">
          Revenue Trend
        </h3>
        <RevenueChart data={MOCK_REVENUE} />
      </div>
    </div>
  );
};

export default Payments;
