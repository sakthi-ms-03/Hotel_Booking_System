import StatusCard from "@/admin/components/cards/StatusCard";

const SYSTEMS = [
  { label: "Booking Requests", value: "Healthy", status: "ok" },
  { label: "Active Reservations", value: "Stable", status: "ok" },
  { label: "Cancellations", value: "Slightly High", status: "warning" },
];

const SystemStatus = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-white/70 backdrop-blur-xl
        p-6
        shadow-[0_25px_60px_rgba(0,0,0,0.12)]
      "
    >
      {/* Glow */}
      <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl" />

      <div className="relative z-10 space-y-4">
        <h3 className="text-sm font-semibold text-slate-900">
          Booking Health Status
        </h3>

        {SYSTEMS.map((sys) => (
          <StatusCard key={sys.label} {...sys} />
        ))}
      </div>
    </div>
  );
};

export default SystemStatus;
