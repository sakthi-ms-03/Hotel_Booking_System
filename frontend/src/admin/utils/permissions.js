export const PERMISSIONS = {
  USERS: "users",
  HOSTS: "hosts",
  HOTELS: "hotels",
  BOOKINGS: "bookings",
  PAYMENTS: "payments",
  ANALYTICS: "analytics",
  REVIEWS: "reviews",
  SUPPORT: "support",
  SETTINGS: "settings",
};

export const ROLE_MAP = {
  admin: Object.values(PERMISSIONS),
  support: [
    PERMISSIONS.USERS,
    PERMISSIONS.BOOKINGS,
    PERMISSIONS.REVIEWS,
    PERMISSIONS.SUPPORT,
  ],
  finance: [PERMISSIONS.PAYMENTS, PERMISSIONS.ANALYTICS],
};
