import { NavLink } from "react-router-dom";

const HostSidebarItem = ({ label, path, icon: Icon }) => {
  return (
    <NavLink
      to={path}
      end
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
        ${
          isActive
            ? "bg-emerald-600 text-white shadow-md"
            : "text-slate-300 hover:bg-slate-800 hover:text-white"
        }`
      }
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );
};

export default HostSidebarItem;
