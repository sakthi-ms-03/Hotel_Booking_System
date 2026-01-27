import RadialProgress from "./RadialProgress";

const GRADIENTS = [
  ["#7C3AED", "#EC4899"],
  ["#38BDF8", "#7C3AED"],
  ["#F59E0B", "#EC4899"],
];

const MultiRingProgress = ({ data = [] }) => {
  const average =
    data.reduce((acc, cur) => acc + cur.value, 0) / data.length;

  return (
    <div className="relative h-48 w-48">
      {data.map((item, index) => (
        <div
          key={item.label}
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: `scale(${1 - index * 0.17})` }}
        >
          <RadialProgress
            value={item.value}
            size={180}
            strokeWidth={10}
            gradient={GRADIENTS[index]}
          />
        </div>
      ))}

      {/* CENTER */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs uppercase tracking-wide text-slate-500">
          Overall
        </span>
        <span className="text-2xl font-bold text-slate-900">
          {Math.round(average)}%
        </span>
      </div>
    </div>
  );
};

export default MultiRingProgress;
