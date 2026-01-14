import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import Navbar from "./Navbar";
import { AuthContext } from "../../context/AuthContext";

const PublicLayout = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  // ✅ Redirect host/admin ONLY when they try to access public pages
  if (user?.role === "host" && location.pathname.startsWith("/")) {
    return <Navigate to="/host" replace />;
  }

  if (user?.role === "admin" && location.pathname.startsWith("/")) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </>
  );
};

export default PublicLayout;
