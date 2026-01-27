import { useMemo } from "react";

//  role: "admin" | "support" | "finance"

const ROLE_PERMISSIONS = {
  admin: [
    "users",
    "hosts",
    "hotels",
    "bookings",
    "payments",
    "analytics",
    "reviews",
    "support",
    "settings",
  ],
  support: ["users", "bookings", "reviews", "support"],
  finance: ["payments", "analytics"],
};

const useAdminPermissions = (role = "admin") => {
  const permissions = useMemo(
    () => ROLE_PERMISSIONS[role] || [],
    [role]
  );

  const canAccess = (module) => permissions.includes(module);

  return {
    role,
    permissions,
    canAccess,
    isAdmin: role === "admin",
  };
};

export default useAdminPermissions;
