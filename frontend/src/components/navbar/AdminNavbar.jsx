import Notifications from "./Notifications";
import ProfileDropdown from "./ProfileDropdown";

const AdminNavbar = () => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">
      {/* Left */}
      <h1 className="text-lg font-semibold text-slate-800">
        Admin Dashboard
      </h1>

      {/* Right */}
      <div className="flex items-center gap-4">
        <Notifications />
        <ProfileDropdown />
      </div>
    </header>
  );
};

export default AdminNavbar;
