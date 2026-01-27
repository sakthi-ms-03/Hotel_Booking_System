import RevenueChart from "@/admin/components/charts/RevenueChart";

const REVENUE_DATA = [
  { label: "Jan", value: 420000 },
  { label: "Feb", value: 510000 },
  { label: "Mar", value: 610000 },
  { label: "Apr", value: 580000 },
];

const RevenueOverview = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">
          Revenue Overview
        </h3>
        <span className="text-xs text-slate-500">
          Monthly
        </span>
      </div>

      <RevenueChart data={REVENUE_DATA} />
    </div>
  );
};

export default RevenueOverview;
