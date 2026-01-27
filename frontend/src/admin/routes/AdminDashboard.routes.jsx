/* ===== DASHBOARD ===== */
import AdminDashboard from "@/admin/pages/dashboard/AdminDashboard";

/* ===== USERS ===== */
import UsersManagement from "@/admin/pages/users/UsersManagement";

/* ===== HOSTS ===== */
import HostsManagement from "@/admin/pages/hosts/HostsManagement";

/* ===== HOTELS ===== */
import HotelsManagement from "@/admin/pages/hotels/HotelsManagement";
import RoomsManagement from "@/admin/pages/hotels/RoomsManagement";

/* ===== BOOKINGS ===== */
import BookingsManagement from "@/admin/pages/bookings/BookingsManagement";

/* ===== PAYMENTS ===== */
import Payments from "@/admin/pages/payments/Payments";
import Payouts from "@/admin/pages/payments/Payouts";
import Transactions from "@/admin/pages/payments/Transactions";

/* ===== ANALYTICS ===== */
import PlatformAnalytics from "@/admin/pages/analytics/PlatformAnalytics";
import RevenueAnalytics from "@/admin/pages/analytics/RevenueAnalytics";
import BookingAnalytics from "@/admin/pages/analytics/BookingAnalytics";
import UserAnalytics from "@/admin/pages/analytics/UserAnalytics";

/* ===== REVIEWS ===== */
import ReviewsManagement from "@/admin/pages/reviews/ReviewsManagement";

/* ===== SUPPORT ===== */
import SupportTickets from "@/admin/pages/support/SupportTickets";

/* ===== SETTINGS ===== */
import SystemSettings from "@/admin/pages/settings/SystemSettings";
import RolePermissions from "@/admin/pages/settings/RolePermissions";

/* ===== PROFILE ===== */
import AdminProfile from "@/admin/pages/profile/AdminProfile";
import HotelApprovalRequests from "../pages/hotels/HotelApprovalRequests";


const AdminDashboardRoutes = {
  children: [
    { index: true, element: <AdminDashboard /> },

    { path: "users", element: <UsersManagement /> },
    { path: "hosts", element: <HostsManagement /> },

    { path: "hotels", element: <HotelsManagement /> },
    { path: "hotels/approvals", element: <HotelApprovalRequests /> },
    { path: "hotels/:hotelId/rooms", element: <RoomsManagement /> },

    { path: "bookings", element: <BookingsManagement /> },

    { path: "payments", element: <Payments /> },
    { path: "payments/payouts", element: <Payouts /> },
    { path: "payments/transactions", element: <Transactions /> },

    { path: "analytics", element: <PlatformAnalytics /> },
    { path: "analytics/revenue", element: <RevenueAnalytics /> },
    { path: "analytics/bookings", element: <BookingAnalytics /> },
    { path: "analytics/users", element: <UserAnalytics /> },

    { path: "reviews", element: <ReviewsManagement /> },
    { path: "support", element: <SupportTickets /> },

    { path: "settings", element: <SystemSettings /> },
    { path: "settings/roles", element: <RolePermissions /> },

    { path: "profile", element: <AdminProfile /> },
  ],
};

export default AdminDashboardRoutes;
