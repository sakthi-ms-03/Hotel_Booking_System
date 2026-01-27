const STATUS_COLOR = {
  Healthy: "text-emerald-600",
  Moderate: "text-amber-600",
  Risk: "text-red-600",
};

const ProgressLegend = ({ items = [] }) => {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={item.label} className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span
              className="h-3 w-3 rounded-full"
              style={{
                background:
                  index === 0
                    ? "linear-gradient(to right,#7C3AED,#EC4899)"
                    : index === 1
                    ? "linear-gradient(to right,#38BDF8,#7C3AED)"
                    : "linear-gradient(to right,#F59E0B,#EC4899)",
              }}
            />
            <span className="text-sm text-slate-600">
              {item.label}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-slate-900">
              {item.value}%
            </span>
            <span className={`text-xs font-medium ${STATUS_COLOR[item.status]}`}>
              {item.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressLegend;
