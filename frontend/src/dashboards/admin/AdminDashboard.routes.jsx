import AdminLayout from "@/layouts/admin/AdminLayout";
import AdminDashboard from "./AdminDashboard";
import UsersManagement from "./UsersManagement";
import HotelsManagement from "./HotelsManagement";
import BookingsManagement from "./BookingsManagement";
import PlatformAnalytics from "./PlatformAnalytics";

const AdminDashboardRoutes = {
  path: "/admin",
  element: <AdminLayout />,
  children: [
    { index: true, element: <AdminDashboard /> },
    { path: "users", element: <UsersManagement /> },
    { path: "hotels", element: <HotelsManagement /> },
    { path: "bookings", element: <BookingsManagement /> },
    { path: "analytics", element: <PlatformAnalytics /> },
  ],
};

export default AdminDashboardRoutes;
