import PageHeader from "@/admin/components/common/PageHeader";
import RevenueChart from "@/admin/components/charts/RevenueChart";
import StatCard from "@/admin/components/cards/StatCard";
import { FaMoneyBillWave } from "react-icons/fa";

const REVENUE_DATA = [
  { label: "Jan", value: 420000 },
  { label: "Feb", value: 510000 },
  { label: "Mar", value: 610000 },
  { label: "Apr", value: 580000 },
];

const RevenueAnalytics = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Revenue Analytics"
        subtitle="Track platform revenue performance"
      />

      <StatCard
        title="Total Revenue"
        value="₹21.1L"
        icon={FaMoneyBillWave}
        trend="14%"
        positive
      />

      <div className="rounded-2xl bg-white border p-5 shadow-sm">
        <RevenueChart data={REVENUE_DATA} />
      </div>
    </div>
  );
};

export default RevenueAnalytics;
