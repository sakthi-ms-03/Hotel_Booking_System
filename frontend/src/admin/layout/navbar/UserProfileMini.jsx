import { useEffect, useRef, useState } from "react";
import { FaChevronDown, FaUser, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserProfileMini = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    // 1️⃣ Clear auth data
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");

    // 2️⃣ Redirect to login
    navigate("/admin/login", { replace: true });
  };

  /* ================= PROFILE ================= */
  const goToProfile = () => {
    setOpen(false);
    navigate("/admin/profile");
  };

  return (
    <div ref={ref} className="relative">
      {/* TRIGGER */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          flex items-center gap-3
          rounded-2xl
          bg-white/70 backdrop-blur
          px-3 py-2
          shadow-md
          hover:shadow-lg
          transition
        "
      >
        <img
          src="https://i.pravatar.cc/40"
          alt="Admin"
          className="h-8 w-8 rounded-full object-cover"
        />

        <div className="hidden sm:block text-left">
          <p className="text-xs font-semibold text-slate-800">
            Admin
          </p>
          <p className="text-[10px] text-slate-500">
            Super Admin
          </p>
        </div>

        <FaChevronDown
          className={`text-slate-400 text-xs transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          className="
            absolute right-0 mt-3 w-48
            rounded-2xl
            bg-white/80 backdrop-blur-xl
            shadow-[0_20px_40px_rgba(0,0,0,0.12)]
            border border-white/40
            overflow-hidden
            z-50
          "
        >
          {/* HEADER */}
          <div className="px-4 py-3 border-b border-slate-100">
            <p className="text-sm font-semibold text-slate-800">
              Admin
            </p>
            <p className="text-xs text-slate-500">
              admin@platform.com
            </p>
          </div>

          {/* PROFILE */}
          <button
            onClick={goToProfile}
            className="
              flex w-full items-center gap-3
              px-4 py-2.5
              text-sm text-slate-700
              hover:bg-purple-50
              transition
            "
          >
            <FaUser className="text-purple-500" />
            Profile
          </button>

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="
              flex w-full items-center gap-3
              px-4 py-2.5
              text-sm text-red-600
              hover:bg-red-50
              transition
            "
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserProfileMini;
