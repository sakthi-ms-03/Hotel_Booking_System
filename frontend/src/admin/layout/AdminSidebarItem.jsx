import { NavLink } from "react-router-dom";

const AdminSidebarItem = ({ label, path, icon: Icon }) => {
  return (
    <NavLink
      to={path}
      end
      className={({ isActive }) =>
        `
        group flex items-center gap-3
        px-4 py-3 rounded-2xl
        text-sm font-medium
        transition-all duration-200

        ${
          isActive
            ? "bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-[0_10px_30px_rgba(236,72,153,0.35)]"
            : "text-slate-600 hover:bg-purple-50"
        }
        `
      }
    >
      <Icon size={18} />
      <span>{label}</span>
    </NavLink>
  );
};

export default AdminSidebarItem;
