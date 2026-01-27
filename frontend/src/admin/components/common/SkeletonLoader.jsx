const SkeletonLine = ({ width = "w-full" }) => (
  <div
    className={`h-3 ${width} rounded-md bg-slate-200 animate-pulse`}
  />
);

const SkeletonLoader = ({ rows = 3 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <SkeletonLine key={i} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
