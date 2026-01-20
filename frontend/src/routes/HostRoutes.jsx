import { useRoutes } from "react-router-dom";
import HostDashboardRoutes from "@/dashboards/host/HostDashboard.routes";
import ProtectedRoute from "./ProtectedRoute";
import Unauthorized from "@/pages/unauthorized/Unauthorized";
import { ROLES } from "@/utils/roles";

const HostRoutes = () => {
  return useRoutes([
    {
      path: HostDashboardRoutes.path,
      element: (
        <ProtectedRoute allowedRoles={[ROLES.HOST]}>
          {HostDashboardRoutes.element}
        </ProtectedRoute>
      ),
      children: HostDashboardRoutes.children,
    },
    {
      path: "/unauthorized",
      element: <Unauthorized />,
    },
  ]);
};

export default HostRoutes;
