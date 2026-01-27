import { useRoutes } from "react-router-dom";

/* ================= LAYOUTS ================= */
import PublicLayout from "@/layouts/PublicLayout";
import HostLayout from "@/layouts/host/HostLayout";
import AdminLayout from "@/admin/layout/AdminLayout";

/* ================= PUBLIC ================= */
import Home from "@/pages/Home";
import SearchResults from "@/pages/SearchResults";
import HotelDetails from "@/pages/HotelDetails";
import MyBookings from "@/pages/MyBookings";

/* ================= ADMIN ================= */
import AdminDashboard from "@/admin/pages/dashboard/AdminDashboard";
import UsersManagement from "@/admin/pages/users/UsersManagement";
import HostsManagement from "@/admin/pages/hosts/HostsManagement";
import HotelsManagement from "@/admin/pages/hotels/HotelsManagement";
import RoomsManagement from "@/admin/pages/hotels/RoomsManagement";
import BookingsManagement from "@/admin/pages/bookings/BookingsManagement";
import PlatformAnalytics from "@/admin/pages/analytics/PlatformAnalytics";
import RevenueAnalytics from "@/admin/pages/analytics/RevenueAnalytics";
import BookingAnalytics from "@/admin/pages/analytics/BookingAnalytics";
import UserAnalytics from "@/admin/pages/analytics/UserAnalytics";
import Payments from "@/admin/pages/payments/Payments";
import Payouts from "@/admin/pages/payments/Payouts";
import Transactions from "@/admin/pages/payments/Transactions";
import ReviewsManagement from "@/admin/pages/reviews/ReviewsManagement";
import SupportTickets from "@/admin/pages/support/SupportTickets";
import SystemSettings from "@/admin/pages/settings/SystemSettings";
import RolePermissions from "@/admin/pages/settings/RolePermissions";
import AdminProfile from "@/admin/pages/profile/AdminProfile";

/* ================= HOST ================= */
import HostDashboard from "@/dashboards/host/HostDashboard";
import HotelProfile from "@/dashboards/host/HotelProfile";
import MyBookingsHost from "@/dashboards/host/MyBookings";
import Earnings from "@/dashboards/host/Earnings";
import Reviews from "@/dashboards/host/Reviews";
import Guests from "@/dashboards/host/Guests";

/* ================= AUTH ================= */
import ForgotPassword from "@/pages/auth/ForgotPassword";

/* ================= COMMON ================= */
import ProtectedRoute from "@/routes/ProtectedRoute";
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import NotFound from "@/pages/not-found/NotFound";
import { ROLES } from "@/utils/roles";
import HotelApprovalRequests from "@/admin/pages/hotels/HotelApprovalRequests";

const AppRoutes = () => {
  return useRoutes([
    { path: "/forgot-password", element: <ForgotPassword /> },

    /* ================= PUBLIC ================= */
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
        { path: "hosts", element: <HostsManagement /> },
        { path: "hotels", element: <HotelsManagement /> },
        { path: "hotels/approvals", element: <HotelApprovalRequests /> },
        { path: "hotels/:hotelId/rooms", element: <RoomsManagement /> },
        { path: "bookings", element: <BookingsManagement /> },
        { path: "analytics", element: <PlatformAnalytics /> },
        { path: "analytics/revenue", element: <RevenueAnalytics /> },
        { path: "analytics/bookings", element: <BookingAnalytics /> },
        { path: "analytics/users", element: <UserAnalytics /> },
        { path: "payments", element: <Payments /> },
        { path: "payments/payouts", element: <Payouts /> },
        { path: "payments/transactions", element: <Transactions /> },
        { path: "reviews", element: <ReviewsManagement /> },
        { path: "support", element: <SupportTickets /> },
        { path: "settings", element: <SystemSettings /> },
        { path: "settings/roles", element: <RolePermissions /> },
        { path: "profile", element: <AdminProfile /> },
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
        { path: "hotels", element: <HotelProfile /> },
        { path: "rooms", element: <HotelProfile /> },
        { path: "calendar", element: <MyBookingsHost /> },
        { path: "bookings", element: <MyBookingsHost /> },
        { path: "guests", element: <Guests /> },
        { path: "earnings", element: <Earnings /> },
        { path: "pricing", element: <Earnings /> },
        { path: "reviews", element: <Reviews /> },
        { path: "settings", element: <Reviews /> },
        { path: "support", element: <Reviews /> },
      ],
    },

    { path: "/unauthorized", element: <Unauthorized /> },
    { path: "*", element: <NotFound /> },
  ]);
};

export default AppRoutes;
