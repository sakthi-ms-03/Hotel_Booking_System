import { useState } from "react";

// BLOCKS 
import KPISection from "./blocks/KPISection";
import ProjectStatistics from "./blocks/ProjectStatistics";
import RevenueOverview from "./blocks/RevenueOverview";
import BookingTrends from "./blocks/BookingTrends";
import CompletionRate from "./blocks/CompletionRate";
import EmailStatistics from "./blocks/EmailStatistics";
import DestinationDistribution from "./blocks/DestinationDistribution";
import SystemStatus from "./blocks/SystemStatus";
import RecentActivityPanel from "./blocks/RecentActivityPanel";
import UserGrowth from "./blocks/UserGrowth";
import TodayAtGlance from "./blocks/TodayAtGlance";
import RecentUsers from "./blocks/RecentUsers";
import RecentHotels from "./blocks/RecentHotels";

/*  WIDGETS  */
import FloatingMetric from "./widgets/FloatingMetric";
import OverlayPanel from "./widgets/OverlayPanel";

/*  CALENDAR  */
import MiniCalendar from "@/admin/components/calendar/MiniCalendar";

/*  ICONS  */
import { FaMoneyBillWave } from "react-icons/fa";

const AdminDashboard = () => {
  const [showEmailStats, setShowEmailStats] = useState(false);

  return (
    <div className="relative space-y-10">

{/* KPI STRIP */}
<KPISection />

{/* MAIN DASHBOARD GRID */}
<div className="grid grid-cols-12 gap-8">

  {/*  PRIMARY ANALYTICS  */}
  <div className="col-span-12 xl:col-span-8 space-y-8">

    {/* PROJECT STATISTICS */}
    <div className="relative">
      <ProjectStatistics />
      <FloatingMetric
        title="Today's Revenue"
        value="₹1.42L"
        icon={FaMoneyBillWave}
      />
    </div>

    {/* USER GROWTH */}
    <UserGrowth />

    {/* COMPLETION RATE */}
    <CompletionRate />
  </div>

  {/*  RIGHT INSIGHTS PANEL  */}
  <div className="col-span-12 xl:col-span-4 space-y-6">
    <TodayAtGlance />

    <MiniCalendar
      events={[
        { day: 5 },
        { day: 12 },
        { day: 18 },
        { day: 26 },
      ]}
    />

    <SystemStatus />

    <button
      onClick={() => setShowEmailStats(true)}
      className="w-full rounded-2xl bg-white p-4 text-sm font-semibold text-rose-600 shadow-sm hover:bg-rose-50 transition"
    >
      View Email Statistics →
    </button>
  </div>
</div>

{/* FULL-WIDTH ANALYTICS ROW (FIX) */}
<div className="grid grid-cols-12 gap-8">
  <div className="col-span-12 xl:col-span-6">
    <RevenueOverview />
  </div>

  <div className="col-span-12 xl:col-span-6">
    <BookingTrends />
  </div>
</div>

{/* ACTIVITY & TABLES */}
<div className="grid grid-cols-12 gap-6">
  <div className="col-span-12 xl:col-span-6">
    <RecentActivityPanel />
  </div>

  <div className="col-span-12 xl:col-span-3">
    <RecentUsers />
  </div>

  <div className="col-span-12 xl:col-span-3">
    <RecentHotels />
  </div>
</div>


      {/* OVERLAY PANELS */}
      <OverlayPanel
        open={showEmailStats}
        title="Email Performance"
        onClose={() => setShowEmailStats(false)}
      >
        <EmailStatistics />
        <DestinationDistribution />
      </OverlayPanel>

    </div>
  );
};

export default AdminDashboard;
