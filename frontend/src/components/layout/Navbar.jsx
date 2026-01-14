import { useContext, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, NavLink } from "react-router-dom";
import { FaGlobe, FaBars, FaUserCircle } from "react-icons/fa";

import { AuthContext } from "../../context/AuthContext";
import SearchBar from "../search/SearchBar";
import Modal from "../common/Modal";
import LoginModal from "../auth/LoginModal";
import RegisterModal from "../auth/RegisterModal";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [authType, setAuthType] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const hideSearchBar = location.pathname === "/my-bookings";

  const isSearchPage =
    location.pathname === "/search" ||
    location.pathname.startsWith("/hotels");

  /* URL → MODAL */
  useEffect(() => {
    if (location.pathname === "/login") setAuthType("login");
    else if (location.pathname === "/register") setAuthType("register");
    else setAuthType(null);
  }, [location.pathname]);

  /* SCROLL */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* OUTSIDE CLICK */
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed w-full z-50 bg-gray-100 transition-all">
        <div className="max-w-7xl mx-auto px-4">

          {/* TOP BAR */}
          <div className="h-16 flex items-center justify-between">

            {/* LOGO */}
            <Link
              to="/"
              className="text-2xl tracking-tighter font-bold text-rose-500"
            >
              Logo
            </Link>

            {/* CENTER AREA */}
            <div className="flex-1 flex justify-center">

              {/* MENU */}
              {!scrolled && !isSearchPage && (
                <div className="hidden md:flex items-center space-x-10">
                  {[
                    { to: "/", label: "Homes", icon: "🏨" },
                    { to: "/experiences", label: "Experiences", icon: "🧭" },
                    { to: "/services", label: "Services", icon: "🛎️" },
                  ].map(({ to, label, icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `group flex items-center gap-2 font-semibold text-lg
                        ${
                          isActive
                            ? "text-black underline underline-offset-8"
                            : "text-gray-500"
                        }
                        hover:text-black`
                      }
                    >
                      <span className="text-3xl transition-transform duration-300 group-hover:scale-125">
                        {icon}
                      </span>
                      {label}
                    </NavLink>
                  ))}
                </div>
              )}

{(scrolled || isSearchPage) && !hideSearchBar && (
  <div className="hidden md:block w-full max-w-xl">
    <SearchBar compact />
  </div>
)}

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              {/* BECOME HOST (ONLY IF NOT HOST) */}
              {(!user || user.role === "user") && (
                <button
                  onClick={() => navigate("/register")}
                  className="hidden md:block text-sm font-medium hover:bg-gray-100 px-3 py-2 rounded-full"
                >
                  Become a host
                </button>
              )}

              <button className="p-2 rounded-full hover:bg-gray-100">
                <FaGlobe />
              </button>

              {/* USER MENU */}
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 border rounded-full px-3 py-2 hover:shadow-md bg-white"
                >
                  <FaBars />
                  <FaUserCircle size={22} />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg overflow-hidden text-sm">
                    {!user ? (
                      <>
                        <button
                          onClick={() => navigate("/login")}
                          className="w-full px-4 py-3 hover:bg-gray-100"
                        >
                          Log in
                        </button>
                        <button
                          onClick={() => navigate("/register")}
                          className="w-full px-4 py-3 hover:bg-gray-100"
                        >
                          Sign up
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/my-bookings"
                          className="block px-4 py-3 hover:bg-gray-100"
                        >
                          My bookings
                        </Link>

                        {/* HOST ONLY */}
                        {user.role === "host" && (
                          <Link
                            to="/host/create-hotel"
                            className="block px-4 py-3 hover:bg-gray-100"
                          >
                            Create Hotel
                          </Link>
                        )}

                        {/* DASHBOARD */}
                        {(user.role === "host" || user.role === "admin") && (
                          <Link
                            to={user.role === "admin" ? "/admin" : "/host"}
                            className="block px-4 py-3 hover:bg-gray-100"
                          >
                            Dashboard
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full px-4 py-3 hover:bg-gray-100 text-red-500"
                        >
                          Logout
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SEARCH BELOW */}
{!scrolled && !isSearchPage && !hideSearchBar && (
  <div className="pb-4 hidden md:block">
    <SearchBar />
  </div>
)}

        </div>
      </nav>

      {/* AUTH MODAL */}
      <Modal isOpen={!!authType} onClose={() => navigate("/")}>
        {authType === "login" && (
          <LoginModal
            closeModal={() => navigate("/")}
            switchToRegister={() => navigate("/register")}
          />
        )}
        {authType === "register" && (
          <RegisterModal switchToLogin={() => navigate("/login")} />
        )}
      </Modal>
    </>
  );
};

export default Navbar;
