import { LineChart, Line } from "recharts";

const MiniSparkline = ({ data = [], positive = true }) => {
  if (!data.length) return null;

  return (
    <LineChart
      width={90}
      height={32}
      data={data}
      margin={{ top: 5, bottom: 5, left: 0, right: 0 }}
    >
      <Line
        type="monotone"
        dataKey="value"
        stroke={positive ? "#e11d48" : "#64748b"}
        strokeWidth={2}
        dot={false}
      />
    </LineChart>
  );
};

export default MiniSparkline;
