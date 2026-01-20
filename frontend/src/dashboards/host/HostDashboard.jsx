import {
  FaHotel,
  FaBed,
  FaClipboardList,
  FaMoneyBillWave,
  FaStar,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaArrowUp,
  FaArrowDown,
  FaUsers,
  FaCalendarAlt,
} from "react-icons/fa";

/* ===== CARDS ===== */
import StatCard from "@/components/cards/StatCard";
import InfoCard from "@/components/cards/InfoCard";
import BookingProgressCard from "@/components/cards/BookingProgressCard";
import UpcomingBookings from "@/components/cards/UpcomingBookings";
import RecentActivity from "@/components/cards/RecentActivity";
import AvailabilityCalendar from "@/components/cards/AvailabilityCalendar";
import PayoutSummary from "@/components/cards/PayoutSummary";
import RatingSummary from "@/components/cards/RatingSummary";

/* ===== CHARTS ===== */
import RevenueChart from "@/components/charts/RevenueChart";
import BookingChart from "@/components/charts/BookingChart";
import DestinationChart from "@/components/charts/DestinationChart";

const HostDashboard = () => {
  /* ================= HOTEL PROFILE ================= */
  const hotel = {
    name: "Ocean Breeze Resort",
    city: "Goa",
    rating: 4.6,
    totalReviews: 342,
    approved: true,
    active: true,
  };

  /* ================= KPI STATS ================= */
  const stats = [
    {
      title: "Total Rooms",
      value: "18",
      icon: FaBed,
      color: "blue",
      trend: "+4%",
      trendUp: true,
    },
    {
      title: "Active Bookings",
      value: "24",
      icon: FaClipboardList,
      color: "green",
      trend: "+12%",
      trendUp: true,
    },
    {
      title: "Guests Today",
      value: "52",
      icon: FaUsers,
      color: "orange",
      trend: "+8%",
      trendUp: true,
    },
    {
      title: "Monthly Earnings",
      value: "₹1,42,000",
      icon: FaMoneyBillWave,
      color: "purple",
      trend: "-3%",
      trendUp: false,
    },
  ];

  /* ================= CHART DATA ================= */
  const revenueData = [
    { label: "Jan", revenue: 52000 },
    { label: "Feb", revenue: 48000 },
    { label: "Mar", revenue: 61000 },
    { label: "Apr", revenue: 73000 },
    { label: "May", revenue: 69000 },
    { label: "Jun", revenue: 81000 },
  ];

  const bookingData = [
    { label: "Mon", bookings: 12 },
    { label: "Tue", bookings: 18 },
    { label: "Wed", bookings: 15 },
    { label: "Thu", bookings: 22 },
    { label: "Fri", bookings: 27 },
    { label: "Sat", bookings: 31 },
    { label: "Sun", bookings: 28 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-emerald-50 p-8 space-y-10">

      {/* ================= PAGE HEADER ================= */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          Host Dashboard
        </h1>
        <p className="text-sm text-gray-500 max-w-3xl">
          Manage your property, monitor bookings, track revenue, and analyze guest activity in real time.
        </p>
      </div>

      {/* ================= HOTEL HERO BANNER ================= */}
      <div className="relative overflow-hidden rounded-3xl border bg-white shadow-md">

        {/* Decorative gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-100/70 via-white to-emerald-100/70" />

        <div className="relative p-8 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8">

          {/* LEFT INFO */}
          <div className="flex items-start gap-6">
            <div className="p-5 rounded-2xl bg-indigo-600 text-white shadow-xl">
              <FaHotel size={36} />
            </div>

            <div>
              <h2 className="text-2xl font-semibold text-gray-900">
                {hotel.name}
              </h2>

              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mt-2">
                <div className="flex items-center gap-1">
                  <FaMapMarkerAlt />
                  <span>{hotel.city}</span>
                </div>

                <span className="text-gray-300">•</span>

                <div className="flex items-center gap-1">
                  <FaStar className="text-yellow-500" />
                  <span className="font-medium">{hotel.rating}</span>
                  <span className="text-gray-400">
                    ({hotel.totalReviews} reviews)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT STATUS */}
          <div className="flex flex-wrap items-center gap-4">

            {hotel.approved ? (
              <span className="px-4 py-2 text-xs font-semibold rounded-full bg-green-100 text-green-700 flex items-center gap-1">
                <FaCheckCircle />
                Approved
              </span>
            ) : (
              <span className="px-4 py-2 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-700">
                Pending Approval
              </span>
            )}

            {hotel.active ? (
              <span className="px-4 py-2 text-xs font-semibold rounded-full bg-emerald-100 text-emerald-700">
                Active
              </span>
            ) : (
              <span className="px-4 py-2 text-xs font-semibold rounded-full bg-red-100 text-red-700">
                Inactive
              </span>
            )}

            <button className="ml-2 px-6 py-2 text-sm rounded-xl bg-indigo-600 text-white shadow hover:bg-indigo-700 transition">
              View Profile
            </button>
          </div>
        </div>
      </div>

      {/* ================= KPI CARDS – SINGLE ROW ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="relative overflow-hidden rounded-2xl border bg-white shadow-sm p-6"
          >
            {/* Soft glow */}
            <div
              className={`absolute -top-24 -right-24 w-48 h-48 rounded-full opacity-20 blur-3xl ${
                stat.color === "indigo"
                  ? "bg-indigo-400"
                  : stat.color === "emerald"
                  ? "bg-emerald-400"
                  : stat.color === "sky"
                  ? "bg-sky-400"
                  : "bg-amber-400"
              }`}
            />

            <div className="relative">
              <StatCard {...stat} />

              {/* Trend */}
              <div className="mt-4 flex items-center gap-2 text-sm">
                {stat.trendUp ? (
                  <FaArrowUp className="text-green-500" />
                ) : (
                  <FaArrowDown className="text-red-500" />
                )}
                <span
                  className={
                    stat.trendUp ? "text-green-600" : "text-red-600"
                  }
                >
                  {stat.trend}
                </span>
                <span className="text-gray-400">vs last month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ================= QUICK INSIGHTS – SINGLE ROW ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <InfoCard
          icon={FaCalendarAlt}
          title="Check-ins Today"
          value="6"
          description="Guests arriving today"
        />
        <InfoCard
          icon={FaCalendarAlt}
          title="Check-outs Today"
          value="4"
          description="Guests leaving today"
        />
        <InfoCard
          icon={FaBed}
          title="Rooms Available"
          value="5"
          description="For tonight"
        />
      </div>

      {/* ================= MAIN DASHBOARD GRID ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

        {/* ================= LEFT ANALYTICS ================= */}
        <div className="xl:col-span-8 space-y-8">

          {/* REVENUE CHART */}
          <div className="rounded-2xl border bg-white shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  Revenue Overview
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Monthly income performance
                </p>
              </div>

              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs rounded-full bg-indigo-600 text-white">
                  Monthly
                </button>
                <button className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                  Yearly
                </button>
              </div>
            </div>

            <RevenueChart data={revenueData} />
          </div>

          {/* BOOKING CHART */}
          <div className="rounded-2xl border bg-white shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  Booking Trends
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Weekly booking activity
                </p>
              </div>

              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs rounded-full bg-emerald-600 text-white">
                  This Week
                </button>
                <button className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-600">
                  Last Week
                </button>
              </div>
            </div>

            <BookingChart data={bookingData} />
          </div>

          {/* BOOKING PIPELINE */}
          <BookingProgressCard />

          {/* CALENDAR + UPCOMING */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AvailabilityCalendar />
            <UpcomingBookings />
          </div>
        </div>

        {/* ================= RIGHT SIDEBAR ================= */}
        <div className="xl:col-span-4 space-y-8">

          {/* DESTINATION CHART */}
          <div className="rounded-2xl border bg-white shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">
                  Top Guest Locations
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  By country & city
                </p>
              </div>

              <button className="px-3 py-1 text-xs rounded-full bg-blue-600 text-white">
                This Month
              </button>
            </div>

            <DestinationChart />
          </div>

          {/* PAYOUT */}
          <PayoutSummary />

          {/* RATINGS */}
          <RatingSummary
            rating={hotel.rating}
            totalReviews={hotel.totalReviews}
          />

          {/* ACTIVITY */}
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default HostDashboard;
