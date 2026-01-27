import PageHeader from "@/admin/components/common/PageHeader";
import UsersChart from "@/admin/components/charts/UsersChart";
import StatCard from "@/admin/components/cards/StatCard";
import { FaUsers } from "react-icons/fa";

const USERS_DATA = [
  { label: "Jan", value: 120 },
  { label: "Feb", value: 180 },
  { label: "Mar", value: 260 },
  { label: "Apr", value: 340 },
  { label: "May", value: 420 },
];

const UserAnalytics = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="User Analytics"
        subtitle="Track user growth and engagement"
      />

      <StatCard
        title="Active Users"
        value="12,480"
        icon={FaUsers}
        trend="11%"
        positive
      />

      <div className="rounded-2xl bg-white border p-5 shadow-sm">
        <UsersChart data={USERS_DATA} />
      </div>
    </div>
  );
};

export default UserAnalytics;
