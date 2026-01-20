import { useRoutes } from "react-router-dom";
import AdminDashboardRoutes from "@/dashboards/admin/AdminDashboard.routes";
import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import { ROLES } from "@/utils/roles";

const AdminRoutes = () => {
  return useRoutes([
    {
      path: AdminDashboardRoutes.path,
      element: (
        <ProtectedRoute allowedRoles={[ROLES.ADMIN]}>
          {AdminDashboardRoutes.element}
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
