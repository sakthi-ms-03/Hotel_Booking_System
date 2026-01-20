import {
  FaUsers,
  FaHotel,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";

import StatCard from "@/components/cards/StatCard";
import InfoCard from "@/components/cards/InfoCard";

import RevenueChart from "@/components/charts/RevenueChart";
import BookingChart from "@/components/charts/BookingChart";
import UsersChart from "@/components/charts/UsersChart";
import DestinationChart from "@/components/charts/DestinationChart"; // PIE / DONUT

import RecentActivity from "@/components/cards/RecentActivity";
import UsersTable from "@/components/tables/UsersTable";
import HotelsTable from "@/components/tables/HotelsTable";

const AdminDashboard = () => {
  /* ================= KPI STATS ================= */
  const stats = [
    {
      title: "Total Users",
      value: "2,340",
      icon: FaUsers,
      trend: 12,
      trendLabel: "vs last month",
      color: "red",
    },
    {
      title: "Total Hotels",
      value: "186",
      icon: FaHotel,
      trend: 8,
      trendLabel: "vs last month",
      color: "green",
    },
    {
      title: "Total Bookings",
      value: "1,420",
      icon: FaClipboardList,
      trend: -3,
      trendLabel: "vs last month",
      color: "blue",
    },
    {
      title: "Platform Revenue",
      value: "₹8,42,000",
      icon: FaMoneyBillWave,
      trend: 15,
      trendLabel: "vs last month",
      color: "orange",
    },
  ];

  /* ================= CHART DATA ================= */
  const revenueData = [
    { label: "Jan", revenue: 42000 },
    { label: "Feb", revenue: 38000 },
    { label: "Mar", revenue: 51000 },
    { label: "Apr", revenue: 47000 },
    { label: "May", revenue: 59000 },
    { label: "Jun", revenue: 68000 },
  ];

  const bookingData = [
    { label: "Mon", bookings: 34 },
    { label: "Tue", bookings: 52 },
    { label: "Wed", bookings: 41 },
    { label: "Thu", bookings: 63 },
    { label: "Fri", bookings: 58 },
    { label: "Sat", bookings: 71 },
    { label: "Sun", bookings: 66 },
  ];

  const usersData = [
    { label: "Jan", users: 120 },
    { label: "Feb", users: 180 },
    { label: "Mar", users: 260 },
    { label: "Apr", users: 310 },
    { label: "May", users: 420 },
    { label: "Jun", users: 530 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-emerald-50 p-6 space-y-8">

      {/* ================= PAGE HEADER ================= */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Platform Admin Dashboard
        </h1>
        <p className="text-sm text-slate-500 max-w-3xl">
          High level view of platform performance, growth and system health.
        </p>
      </div>

      {/* ================= KPI CARDS (SMALLER & DENSE) ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* ================= QUICK INSIGHTS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <InfoCard
          title="New Users Today"
          description="48 new registrations"
        />
        <InfoCard
          title="Pending Hotel Approvals"
          description="7 hotels waiting for verification"
        />
        <InfoCard
          title="Open Support Tickets"
          description="12 unresolved tickets"
        />
      </div>

      {/* ================= ANALYTICS ROW 1 ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

        {/* REVENUE OVERVIEW - BIG */}
        <div className="xl:col-span-7 rounded-2xl border bg-white shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">
                Revenue Overview
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Monthly platform revenue
              </p>
            </div>

            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs rounded-full bg-indigo-600 text-white">
                Monthly
              </button>
              <button className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-600">
                Yearly
              </button>
            </div>
          </div>

          <RevenueChart data={revenueData} />
        </div>

        {/* PIE / DONUT CHART */}
<div className="xl:col-span-5 rounded-2xl border bg-white shadow-sm p-6 flex flex-col">

  {/* HEADER */}
  <div className="mb-4">
    <h3 className="font-semibold text-slate-900">
      Platform Distribution
    </h3>
    <p className="text-xs text-slate-400 mt-1">
      Bookings by destination
    </p>
  </div>

  {/* CHART CONTAINER - FORCE FIT */}
  <div className="flex-1 flex items-center justify-center">
    <DestinationChart />
  </div>
</div>

      </div>

      {/* ================= ANALYTICS ROW 2 (SAME ROW) ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

        {/* BOOKING TRENDS */}
        <div className="xl:col-span-6 rounded-2xl border bg-white shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">
                Booking Trends
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Weekly booking activity
              </p>
            </div>

            <div className="flex gap-2">
              <button className="px-3 py-1 text-xs rounded-full bg-emerald-600 text-white">
                This Week
              </button>
              <button className="px-3 py-1 text-xs rounded-full bg-slate-100 text-slate-600">
                Last Week
              </button>
            </div>
          </div>

          <BookingChart data={bookingData} />
        </div>

        {/* USER GROWTH */}
        <div className="xl:col-span-6 rounded-2xl border bg-white shadow-sm p-6">
          <div className="mb-4">
            <h3 className="font-semibold text-slate-900">
              User Growth
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              New user registrations per month
            </p>
          </div>

          <UsersChart data={usersData} />
        </div>
      </div>

      {/* ================= RIGHT SIDEBAR ROW ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

        {/* RECENT ACTIVITY */}
        <div className="xl:col-span-5">
          <RecentActivity />
        </div>

        {/* SYSTEM STATUS */}
        <div className="xl:col-span-3 rounded-2xl border bg-white shadow-sm p-5 space-y-4">
          <h3 className="font-semibold text-slate-900">
            System Status
          </h3>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">API Health</span>
            <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
              Operational
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Payments</span>
            <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs">
              Stable
            </span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Notifications</span>
            <span className="px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs">
              Delayed
            </span>
          </div>
        </div>

        {/* QUICK METRICS */}
        <div className="xl:col-span-4 rounded-2xl border bg-white shadow-sm p-5 space-y-4">
          <h3 className="font-semibold text-slate-900">
            Today at a Glance
          </h3>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">New Bookings</span>
            <span className="font-semibold text-slate-900">84</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">New Hotels</span>
            <span className="font-semibold text-slate-900">5</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Cancellations</span>
            <span className="font-semibold text-red-600">12</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-500">Revenue Today</span>
            <span className="font-semibold text-emerald-600">
              ₹1,24,000
            </span>
          </div>
        </div>
      </div>

      {/* ================= MANAGEMENT TABLES ================= */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* USERS TABLE */}
        <div className="rounded-2xl border bg-white shadow-sm p-5">
          <h3 className="font-semibold text-slate-900 mb-4">
            Recent Users
          </h3>
          <UsersTable />
        </div>

        {/* HOTELS TABLE */}
        <div className="rounded-2xl border bg-white shadow-sm p-5">
          <h3 className="font-semibold text-slate-900 mb-4">
            Recent Hotels
          </h3>
          <HotelsTable />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
