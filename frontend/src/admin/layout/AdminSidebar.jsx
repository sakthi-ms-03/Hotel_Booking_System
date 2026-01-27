import adminMenu from "./adminMenu";
import AdminSidebarItem from "./AdminSidebarItem";

const AdminSidebar = () => {
  return (
    <aside
      className="
        fixed left-0 top-0 z-40
        h-screen w-[260px]
        bg-white/80 backdrop-blur-xl
        shadow-[8px_0_40px_rgba(124,58,237,0.15)]
        border-r border-white/40
        flex flex-col
      "
    >
      {/* LOGO */}
      <div className="h-[72px] flex items-center gap-3 px-6">
        <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 text-white flex items-center justify-center font-bold">
          K
        </div>
        <span className="text-lg font-semibold text-slate-900">
          Platform Admin
        </span>
      </div>

      {/* MENU */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        {adminMenu.map((item) => (
          <AdminSidebarItem key={item.path} {...item} />
        ))}
      </nav>

      {/* FOOTER */}
      <div className="px-6 py-4 text-xs text-slate-500">
        © 2026 Admin
      </div>
    </aside>
  );
};

export default AdminSidebar;
