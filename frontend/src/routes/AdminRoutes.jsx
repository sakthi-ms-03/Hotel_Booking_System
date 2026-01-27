import { useRoutes } from "react-router-dom";
import AdminLayout from "@/admin/layout/AdminLayout";
import AdminDashboardRoutes from "@/admin/routes/AdminDashboard.routes";
import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import { ROLES } from "@/utils/roles";

const AdminRoutes = () => {
  return useRoutes([
    {
      path: "/admin",
      element: (
        <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
          <AdminLayout />
        </ProtectedRoute>
      ),
      children: AdminDashboardRoutes.children,
    },
    {
      path: "/unauthorized",
      element: <Unauthorized />,
    },
  ]);
};

export default AdminRoutes;
