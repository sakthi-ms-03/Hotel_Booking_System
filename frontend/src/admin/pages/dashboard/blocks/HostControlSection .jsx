// src/admin/pages/dashboard/blocks/HostControlSection.jsx

import StatCard from "@/admin/components/cards/StatCard";
import InfoCard from "@/admin/components/cards/InfoCard";
import ProgressStatCard from "@/admin/components/cards/ProgressStatCard";
import MetricCard from "@/admin/components/cards/MetricCard";

const HostControlSection = ({ stats }) => {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Total Hosts"
        value={stats.totalHosts}
        subtitle="Registered hosts"
      />

      <InfoCard
        title="Host Status"
        items={[
          { label: "Active", value: stats.activeHosts, color: "green" },
          { label: "Blocked", value: stats.blockedHosts, color: "red" },
        ]}
      />

      <ProgressStatCard
        title="Hotel Approvals"
        progress={stats.approvedHotels}
        total={stats.totalHotels}
      />

      <MetricCard
        title="Rooms Overview"
        value={stats.totalRooms}
        trend={`${stats.activeRooms} Active`}
      />

      <InfoCard
        title="Host Bookings"
        items={[
          { label: "Pending", value: stats.pendingBookings },
          { label: "Accepted", value: stats.acceptedBookings },
          { label: "Rejected", value: stats.rejectedBookings },
        ]}
      />
    </section>
  );
};

export default HostControlSection;
