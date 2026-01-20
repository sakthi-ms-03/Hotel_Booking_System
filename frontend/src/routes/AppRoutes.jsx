import { useRoutes } from "react-router-dom";

/* ===== Layouts ===== */
import PublicLayout from "@/layouts/PublicLayout";
import AdminLayout from "@/layouts/admin/AdminLayout";
import HostLayout from "@/layouts/host/HostLayout";

/* ===== Public Pages ===== */
import Home from "@/pages/Home";
import SearchResults from "@/pages/SearchResults";
import HotelDetails from "@/pages/HotelDetails";
import MyBookings from "@/pages/MyBookings";

/* ===== Admin Pages ===== */
import AdminDashboard from "@/dashboards/admin/AdminDashboard";
import UsersManagement from "@/dashboards/admin/UsersManagement";
import HotelsManagement from "@/dashboards/admin/HotelsManagement";
import BookingsManagement from "@/dashboards/admin/BookingsManagement";
import PlatformAnalytics from "@/dashboards/admin/PlatformAnalytics";

/* ===== Host Pages ===== */
import HostDashboard from "@/dashboards/host/HostDashboard";
import HotelProfile from "@/dashboards/host/HotelProfile";
import MyBookingsHost from "@/dashboards/host/MyBookings";
import Earnings from "@/dashboards/host/Earnings";
import Reviews from "@/dashboards/host/Reviews";

/* ===== Auth Pages ===== */
import ForgotPassword from "@/pages/auth/ForgotPassword";

/* ===== Common ===== */
import ProtectedRoute from "@/routes/ProtectedRoute";
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import NotFound from "@/pages/not-found/NotFound";
import { ROLES } from "@/utils/roles";
import Guests from "@/dashboards/host/Guests";

const AppRoutes = () => {
  return useRoutes([

    { path: "/forgot-password", element: <ForgotPassword /> },

    /* ================= PUBLIC + USER (WITH NAVBAR) ================= */
    {
      element: <PublicLayout />,
      children: [
        { path: "/", element: <Home /> },
        { path: "/search", element: <SearchResults /> },
        { path: "/hotels/:id", element: <HotelDetails /> },
        {
          path: "/my-bookings",
          element: (
            <ProtectedRoute allowedRoles={[ROLES.USER]}>
              <MyBookings />
            </ProtectedRoute>
          ),
        },
      ],
    },

    /* ================= ADMIN ================= */
    {
      path: "/admin",
      element: (
        <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <AdminDashboard /> },
        { path: "users", element: <UsersManagement /> },
        { path: "hotels", element: <HotelsManagement /> },
        { path: "bookings", element: <BookingsManagement /> },
        { path: "analytics", element: <PlatformAnalytics /> },
      ],
    },

    /* ================= HOST ================= */
    {
      path: "/host",
      element: (
        <ProtectedRoute allowedRoles={[ROLES.HOST]}>
          <HostLayout />
        </ProtectedRoute>
      ),
      children: [
        { index: true, element: <HostDashboard /> },
        /* ===== PROPERTY MANAGEMENT ===== */
        { path: "hotels", element: <HotelProfile /> },
        { path: "rooms", element: <HotelProfile /> },        // later replace with Rooms page
        { path: "calendar", element: <MyBookings /> },  // later replace with Calendar page
    
        /* ===== BOOKINGS & GUESTS ===== */
        { path: "bookings", element: <MyBookings /> },
        { path: "guests", element: <Guests /> },    // later replace with Guests page
    
        /* ===== REVENUE & PRICING ===== */
        { path: "earnings", element: <Earnings /> },
        { path: "pricing", element: <Earnings /> },     // later replace with Pricing page
    
        /* ===== REPUTATION ===== */
        { path: "reviews", element: <Reviews /> },
    
        /* ===== SETTINGS & SUPPORT ===== */
        { path: "settings", element: <Reviews /> },     // later replace with Settings page
        { path: "support", element: <Reviews /> },      // later replace with Support page
      
      ],
    },

    /* ================= COMMON ================= */
    { path: "/unauthorized", element: <Unauthorized /> },

    /* ================= 404 ================= */
    { path: "not-found", element: <NotFound /> },
  ]);
};

export default AppRoutes;
