import MultiRingProgress from "@/admin/components/progress/MultiRingProgress";
import ProgressLegend from "@/admin/components/progress/ProgressLegend";

const COMPLETION_DATA = [
  { label: "Host", value: 78, status: "Healthy" },
  { label: "Hotel", value: 64, status: "Moderate" },
  { label: "Payout Setup", value: 52, status: "Risk" },
];

const CompletionRate = () => {
  return (
    <div className="
      relative rounded-3xl
      bg-white/70 backdrop-blur-xl
      p-8 shadow-[0_30px_80px_rgba(0,0,0,0.12)]
    ">
      <div className="absolute -bottom-28 -left-28 h-96 w-96 rounded-full bg-purple-400/20 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">
            Platform Completion Rate
          </h3>
          <p className="text-xs text-slate-500">
            Operational readiness & risk signals
          </p>

          <div className="mt-6">
            <ProgressLegend items={COMPLETION_DATA} />
          </div>

          <div className="mt-4 rounded-xl bg-amber-50 border border-amber-100 p-4">
            <p className="text-sm text-amber-900">
              Payout setup is the biggest bottleneck impacting revenue activation.
            </p>
          </div>
        </div>

        <MultiRingProgress data={COMPLETION_DATA} />
      </div>
    </div>
  );
};

export default CompletionRate;
