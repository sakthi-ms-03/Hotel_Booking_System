import PageHeader from "@/admin/components/common/PageHeader";

const ROLES = [
  {
    role: "Admin",
    permissions: {
      users: true,
      hotels: true,
      bookings: true,
      payments: true,
      analytics: true,
      settings: true,
    },
  },
  {
    role: "Support",
    permissions: {
      users: true,
      hotels: false,
      bookings: true,
      payments: false,
      analytics: false,
      settings: false,
    },
  },
];

const RolePermissions = () => {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Role & Permissions"
        subtitle="Manage access control for admin roles"
      />

      <div className="space-y-6">
        {ROLES.map((role) => (
          <div
            key={role.role}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <h3 className="mb-4 text-sm font-semibold text-slate-900">
              {role.role}
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.keys(role.permissions).map((perm) => (
                <label
                  key={perm}
                  className="flex items-center gap-2 text-sm text-slate-700"
                >
                  <input
                    type="checkbox"
                    defaultChecked={role.permissions[perm]}
                    className="accent-rose-600"
                  />
                  {perm.charAt(0).toUpperCase() + perm.slice(1)}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <button className="rounded-lg bg-rose-600 px-6 py-2 text-sm font-medium text-white hover:bg-rose-700 transition">
        Update Permissions
      </button>
    </div>
  );
};

export default RolePermissions;
