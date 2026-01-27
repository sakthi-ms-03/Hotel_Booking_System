import PageHeader from "@/admin/components/common/PageHeader";
import StatCard from "@/admin/components/cards/StatCard";
import UsersChart from "@/admin/components/charts/UsersChart";
import BookingChart from "@/admin/components/charts/BookingChart";
import DestinationChart from "@/admin/components/charts/DestinationChart";
import { FaUsers, FaHotel, FaClipboardList } from "react-icons/fa";

const USERS_DATA = [
  { label: "Jan", value: 120 },
  { label: "Feb", value: 180 },
  { label: "Mar", value: 260 },
  { label: "Apr", value: 340 },
];

const BOOKINGS_DATA = [
  { label: "Mon", value: 32 },
  { label: "Tue", value: 45 },
  { label: "Wed", value: 40 },
  { label: "Thu", value: 58 },
  { label: "Fri", value: 62 },
];

const DESTINATIONS = [
  { label: "Goa", value: 320 },
  { label: "Ooty", value: 210 },
  { label: "Chennai", value: 180 },
];

const PlatformAnalytics = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Analytics"
        subtitle="Overall platform growth and activity"
      />

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total Users" value="12,480" icon={FaUsers} />
        <StatCard title="Active Hotels" value="386" icon={FaHotel} />
        <StatCard title="Total Bookings" value="8,420" icon={FaClipboardList} />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            User Growth
          </h3>
          <UsersChart data={USERS_DATA} />
        </div>

        <div className="rounded-2xl bg-white border p-5 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            Weekly Bookings
          </h3>
          <BookingChart data={BOOKINGS_DATA} />
        </div>
      </div>

      <div className="rounded-2xl bg-white border p-5 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold text-slate-900">
          Bookings by Destination
        </h3>
        <DestinationChart data={DESTINATIONS} />
      </div>
    </div>
  );
};

export default PlatformAnalytics;
