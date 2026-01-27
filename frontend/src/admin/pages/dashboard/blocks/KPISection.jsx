import { useEffect, useState } from "react";
import MetricCard from "@/admin/components/cards/MetricCard";
import { DASHBOARD_METRICS } from "@/admin/constants/dashboardMetrics";
import { fetchAdminStats } from "@/services/admin.service";

/* TEMP: simple trend shaping from value */
const buildTrend = (value) => [
  { value: value * 0.3 },
  { value: value * 0.5 },
  { value: value * 0.75 },
  { value },
];

const KPISection = () => {
  const [stats, setStats] = useState(null);

  const loadStats = async () => {
    try {
      const { data } = await fetchAdminStats();
      setStats(data);
    } catch (err) {
      console.error("KPI DASHBOARD ERROR", err);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (!stats) return null;

  /* MAP BACKEND DATA TO KPI KEYS */
  const valuesMap = {
    users: stats.totalUsers,
    hotels: stats.activeHotels,
    bookings: stats.totalBookings,
    revenue: stats.totalRevenue,
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
      {DASHBOARD_METRICS.map((metric) => {
        const rawValue = valuesMap[metric.key];

        const displayValue =
          metric.format === "currency"
            ? `₹${(rawValue / 100000).toFixed(1)}L`
            : rawValue.toLocaleString();

        return (
          <MetricCard
            key={metric.key}
            title={metric.title}
            value={displayValue}
            trend={12}      
            positive
            data={buildTrend(rawValue)}
          />
        );
      })}
    </div>
  );
};

export default KPISection;
