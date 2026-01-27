import {
  BarChart,
  Bar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const BookingChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <defs>
          <linearGradient id="bookingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>

        <Bar
          dataKey="value"
          fill="url(#bookingGrad)"
          radius={[12, 12, 0, 0]}
        />

        <Tooltip
          cursor={{ fill: "rgba(124,58,237,0.05)" }}
          contentStyle={{
            borderRadius: 12,
            border: "none",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          }}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BookingChart;
