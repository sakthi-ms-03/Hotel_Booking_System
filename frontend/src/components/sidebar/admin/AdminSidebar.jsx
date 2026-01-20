import adminMenu from "./adminMenu";
import AdminSidebarItem from "./AdminSidebarItem";
import logo from "@/assets/images/logo.svg";

const AdminSidebar = () => {
  return (
    <div className="h-full flex flex-col bg-slate-900 border-r border-slate-800">
      {/* Logo */}
      <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800">
        <img src={logo} alt="Admin Logo" className="h-8 w-8" />
        <span className="text-white text-lg font-semibold tracking-wide">
          Admin Panel
        </span>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {adminMenu.map((item) => (
          <AdminSidebarItem
            key={item.path}
            label={item.label}
            path={item.path}
            icon={item.icon}
          />
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-slate-800 text-xs text-slate-400">
        © {new Date().getFullYear()} Hotel Admin
      </div>
    </div>
  );
};

export default AdminSidebar;
