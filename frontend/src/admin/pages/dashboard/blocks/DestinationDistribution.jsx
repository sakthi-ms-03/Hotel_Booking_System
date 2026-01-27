import DestinationChart from "@/admin/components/charts/DestinationChart";
import ProgressLegend from "@/admin/components/progress/ProgressLegend";

const DESTINATION_DATA = [
  { label: "India", value: 42 },
  { label: "UAE", value: 26 },
  { label: "UK", value: 18 },
  { label: "USA", value: 14 },
];

const DestinationDistribution = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-white/70 backdrop-blur-xl
        p-8
        shadow-[0_30px_80px_rgba(0,0,0,0.12)]
      "
    >
      {/* Glow */}
      <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-purple-400/20 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Destination Distribution
          </h3>
          <p className="text-xs text-slate-500">
            Booking locations
          </p>

          <div className="mt-6">
            <ProgressLegend items={DESTINATION_DATA} />
          </div>
        </div>

        <DestinationChart data={DESTINATION_DATA} />
      </div>
    </div>
  );
};

export default DestinationDistribution;
