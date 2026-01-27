import PageHeader from "@/admin/components/common/PageHeader";

const AdminProfile = () => {
  const handleSave = () => {
    // 🔗 later connect API
    alert("Profile updated successfully");
  };

  const handlePasswordChange = () => {
    alert("Redirect to change password flow");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        subtitle="Manage your account information"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* PROFILE CARD */}
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <img
              src="https://i.pravatar.cc/120"
              alt="Admin Avatar"
              className="h-24 w-24 rounded-full object-cover"
            />

            <h3 className="mt-4 text-lg font-semibold text-slate-900">
              Admin User
            </h3>
            <p className="text-sm text-slate-500">
              admin@hotelplatform.com
            </p>

            <button className="mt-4 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 transition">
              Change Avatar
            </button>
          </div>
        </div>

        {/* PROFILE FORM */}
        <div className="lg:col-span-2 rounded-2xl border bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-sm font-semibold text-slate-900">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-600">
                Full Name
              </label>
              <input
                type="text"
                defaultValue="Admin User"
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
              />
            </div>

            <div>
              <label className="text-sm text-slate-600">
                Email Address
              </label>
              <input
                type="email"
                defaultValue="admin@hotelplatform.com"
                className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
              />
            </div>
          </div>

          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold text-slate-900">
              Security
            </h4>

            <button
              onClick={handlePasswordChange}
              className="rounded-lg border px-4 py-2 text-sm hover:bg-slate-50 transition"
            >
              Change Password
            </button>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={handleSave}
              className="rounded-lg bg-rose-600 px-6 py-2 text-sm font-medium text-white hover:bg-rose-700 transition"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
