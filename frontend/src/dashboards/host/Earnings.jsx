import RevenueCard from "@/components/cards/RevenueCard";
import { FaMoneyBillWave } from "react-icons/fa";

const Earnings = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <RevenueCard
        title="This Month"
        amount={85000}
        subtitle="Updated today"
        icon={FaMoneyBillWave}
        highlight
      />

      <RevenueCard
        title="Last Month"
        amount={72000}
        subtitle="Compared to previous"
        icon={FaMoneyBillWave}
      />

      <RevenueCard
        title="Total Earnings"
        amount={420000}
        subtitle="Lifetime"
        icon={FaMoneyBillWave}
      />
    </div>
  );
};

export default Earnings;
