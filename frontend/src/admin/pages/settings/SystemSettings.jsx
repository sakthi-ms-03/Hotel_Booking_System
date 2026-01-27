import PageHeader from "@/admin/components/common/PageHeader";

const SystemSettings = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="System Settings"
        subtitle="Configure global platform behavior"
      />

      <div className="rounded-2xl border bg-white p-6 shadow-sm space-y-6">
        {/* GENERAL */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">
            General
          </h3>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-800">
                Maintenance Mode
              </p>
              <p className="text-xs text-slate-500">
                Temporarily disable bookings across the platform
              </p>
            </div>
            <input type="checkbox" className="h-5 w-5 accent-rose-600" />
          </div>
        </div>

        {/* BOOKINGS */}
        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">
            Booking Rules
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-600">
                Max nights per booking
              </label>
              <input
                type="number"
                defaultValue={30}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">
                Cancellation window (hours)
              </label>
              <input
                type="number"
                defaultValue={24}
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
              />
            </div>
          </div>
        </div>

        {/* SAVE */}
        <div className="pt-4">
          <button className="rounded-lg bg-rose-600 px-6 py-2 text-sm font-medium text-white hover:bg-rose-700 transition">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
