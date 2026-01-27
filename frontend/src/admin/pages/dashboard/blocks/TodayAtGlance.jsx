import StatCard from "@/admin/components/cards/StatCard";
import {
  FaClipboardList,
  FaUserPlus,
  FaMoneyBillWave,
} from "react-icons/fa";

const TodayAtGlance = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-gradient-to-br from-purple-50 via-pink-50 to-white
        p-6
        shadow-[0_25px_60px_rgba(124,58,237,0.25)]
      "
    >
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Today at a Glance
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Bookings"
          value="42"
          icon={FaClipboardList}
        />
        <StatCard
          title="New Users"
          value="18"
          icon={FaUserPlus}
        />
        <StatCard
          title="Revenue"
          value="₹1.2L"
          icon={FaMoneyBillWave}
        />
      </div>
    </div>
  );
};

export default TodayAtGlance;
