import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
  } from "recharts";
  
  const data = [
    { name: "Goa", value: 320 },
    { name: "Ooty", value: 210 },
    { name: "Bangalore", value: 180 },
    { name: "Chennai", value: 140 },
    { name: "Mumbai", value: 90 },
  ];
  
  const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#3b82f6"];
  
  const CustomTooltip = ({ active, payload }) => {
    if (!active || !payload || !payload.length) return null;
  
    return (
      <div className="bg-white border shadow rounded-lg px-3 py-2">
        <p className="text-xs text-slate-500">{payload[0].name}</p>
        <p className="text-sm font-semibold text-slate-900">
          {payload[0].value} bookings
        </p>
      </div>
    );
  };
  
  const DestinationChart = () => {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-4">
  
        {/* DONUT CHART */}
        <div className="w-full h-52">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={3}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
  
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
  
        {/* LEGEND */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {data.map((item, index) => (
            <div key={item.name} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[index] }}
              />
              <span className="text-slate-600">
                {item.name} ({item.value})
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };
  
  export default DestinationChart;
  