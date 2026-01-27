const HOTELS = [
  {
    name: "Ocean View Resort",
    location: "Goa, India",
  },
  {
    name: "Skyline Suites",
    location: "Dubai, UAE",
  },
  {
    name: "Royal Heritage",
    location: "Jaipur, India",
  },
];

const RecentHotels = () => {
  return (
    <div
      className="
        relative rounded-3xl
        bg-white/70 backdrop-blur-xl
        p-6
        shadow-[0_25px_60px_rgba(0,0,0,0.12)]
      "
    >
      <h3 className="text-sm font-semibold text-slate-900 mb-4">
        Recent Hotels
      </h3>

      <div className="space-y-4">
        {HOTELS.map((hotel) => (
          <div key={hotel.name}>
            <p className="text-sm font-medium text-slate-800">
              {hotel.name}
            </p>
            <p className="text-xs text-slate-500">
              {hotel.location}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentHotels;
