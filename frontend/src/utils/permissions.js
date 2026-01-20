import { ROLES } from "./roles";

export const PERMISSIONS = {
  [ROLES.ADMIN]: {
    users: ["read", "edit", "delete"],
    hotels: ["read", "edit", "delete"],
    bookings: ["read", "cancel"],
    analytics: ["read"],
  },

  [ROLES.HOST]: {
    hotels: ["read", "edit"],
    bookings: ["read"],
    earnings: ["read"],
    reviews: ["read"],
  },

  [ROLES.USER]: {
    bookings: ["read"],
    profile: ["read", "edit"],
  },
};

export const hasPermission = (role, resource, action) => {
  if (!role || !resource || !action) return false;

  return (
    PERMISSIONS[role]?.[resource]?.includes(action) ?? false
  );
};
