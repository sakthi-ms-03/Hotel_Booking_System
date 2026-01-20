import UsersChart from "@/components/charts/UsersChart";

const PlatformAnalytics = () => {
  const usersData = [
    { label: "Week 1", users: 120 },
    { label: "Week 2", users: 180 },
    { label: "Week 3", users: 260 },
    { label: "Week 4", users: 320 },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Platform Analytics</h2>

      <UsersChart data={usersData} />
    </div>
  );
};

export default PlatformAnalytics;
