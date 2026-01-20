import { useState, useRef, useContext } from "react";
import { FaChevronDown, FaUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import avatar from "@/assets/images/avatar.png";
import { useOutsideClick } from "@/hooks/useOutsideClick";
import { AuthContext } from "@/context/AuthContext";

const ProfileDropdown = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  const { logout, openLoginModal } = useContext(AuthContext);

  useOutsideClick(ref, () => setOpen(false));

  /* ================= LOGOUT HANDLER ================= */
  const handleLogout = () => {
    try {
      logout();
  
      // Redirect to home page
      navigate("/");
  
      // Open login modal
      openLoginModal();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };
  

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-slate-100 transition"
      >
        <img
          src={avatar}
          alt="Profile"
          className="h-8 w-8 rounded-full object-cover"
        />
        <FaChevronDown className="text-slate-500" size={12} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-white border rounded-xl shadow-lg overflow-hidden z-50">

          {/* PROFILE */}
          <button
            onClick={() => {
              setOpen(false);
              navigate("/profile"); // optional profile page
            }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 transition"
          >
            <FaUser />
            Profile
          </button>

          <div className="h-px bg-slate-100 my-1" />

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown;
