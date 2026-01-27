import PageHeader from "@/admin/components/common/PageHeader";
import BookingChart from "@/admin/components/charts/BookingChart";
import StatCard from "@/admin/components/cards/StatCard";
import { FaClipboardList } from "react-icons/fa";

const BOOKINGS_DATA = [
  { label: "Mon", value: 34 },
  { label: "Tue", value: 52 },
  { label: "Wed", value: 41 },
  { label: "Thu", value: 63 },
  { label: "Fri", value: 58 },
  { label: "Sat", value: 71 },
];

const BookingAnalytics = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Booking Analytics"
        subtitle="Analyze booking trends and patterns"
      />

      <StatCard
        title="Total Bookings"
        value="8,420"
        icon={FaClipboardList}
        trend="9%"
        positive
      />

      <div className="rounded-2xl bg-white border p-5 shadow-sm">
        <BookingChart data={BOOKINGS_DATA} />
      </div>
    </div>
  );
};

export default BookingAnalytics;
