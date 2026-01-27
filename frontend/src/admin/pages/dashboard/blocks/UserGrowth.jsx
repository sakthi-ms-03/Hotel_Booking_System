import UsersChart from "@/admin/components/charts/UsersChart";

const USER_GROWTH_DATA = [
  { label: "Jan", value: 120 },
  { label: "Feb", value: 180 },
  { label: "Mar", value: 260 },
  { label: "Apr", value: 340 },
  { label: "May", value: 420 },
];

const UserGrowth = () => {
  return (
    <div className="
      relative overflow-hidden rounded-3xl
      bg-white/70 backdrop-blur-xl
      p-8 shadow-[0_30px_80px_rgba(0,0,0,0.12)]
    ">
      {/* GLOWS */}
      <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-pink-400/25 blur-3xl" />
      <div className="absolute -top-24 right-0 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />

      <div className="relative z-10 space-y-6">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              User Growth Intelligence
            </h3>
            <p className="text-xs text-slate-500">
              Monthly active users & growth velocity
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-slate-500">Total Users</p>
            <p className="text-2xl font-bold text-slate-900">12,480</p>
            <span className="text-xs font-semibold text-emerald-500">
              +18% this month
            </span>
          </div>
        </div>

        {/* KPI STRIP */}
        <div className="grid grid-cols-3 gap-4">
          <KPI label="New Users" value="1,420" />
          <KPI label="DAU / MAU" value="38%" />
          <KPI label="Growth Rate" value="2.1%" />
        </div>

        {/* CHART */}
        <UsersChart data={USER_GROWTH_DATA} />

        {/* INSIGHT */}
        <div className="rounded-xl bg-rose-50 border border-rose-100 p-4">
          <p className="text-sm text-rose-900">
            Strong growth momentum driven by mobile onboarding improvements.
            Referral signups increased <b>18%</b> month-over-month.
          </p>
        </div>
      </div>
    </div>
  );
};

const KPI = ({ label, value }) => (
  <div className="rounded-xl bg-slate-50 p-4">
    <p className="text-xs text-slate-500">{label}</p>
    <p className="text-xl font-semibold text-slate-900">{value}</p>
  </div>
);

export default UserGrowth;
