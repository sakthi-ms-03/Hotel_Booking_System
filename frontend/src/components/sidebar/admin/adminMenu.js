import {
  FaChartPie,
  FaUsers,
  FaHotel,
  FaClipboardList,
  FaChartLine,
  FaUserTie,
  FaStar,
  FaMoneyCheckAlt,
  FaFileAlt,
  FaCog,
  FaHeadset,
} from "react-icons/fa";

const adminMenu = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: FaChartPie,
  },

  //  USER MANAGEMENT
  {
    label: "Users",
    path: "/admin/users",
    icon: FaUsers,
  },
  {
    label: "Hosts",
    path: "/admin/hosts",
    icon: FaUserTie,
  },

  //  HOTEL MANAGEMENT
  {
    label: "Hotels",
    path: "/admin/hotels",
    icon: FaHotel,
  },
  {
    label: "Hotel Approvals",
    path: "/admin/hotel-approvals",
    icon: FaClipboardList,
  },

  //  BOOKINGS
  {
    label: "Bookings",
    path: "/admin/bookings",
    icon: FaClipboardList,
  },

  // ⭐ REVIEWS & MODERATION
  {
    label: "Reviews",
    path: "/admin/reviews",
    icon: FaStar,
  },

  // FINANCE
  {
    label: "Payments",
    path: "/admin/payments",
    icon: FaMoneyCheckAlt,
  },

  // ANALYTICS & REPORTS
  {
    label: "Analytics",
    path: "/admin/analytics",
    icon: FaChartLine,
  },
  {
    label: "Reports",
    path: "/admin/reports",
    icon: FaFileAlt,
  },

  //  SYSTEM
  {
    label: "Settings",
    path: "/admin/settings",
    icon: FaCog,
  },
  {
    label: "Support",
    path: "/admin/support",
    icon: FaHeadset,
  },
];

export default adminMenu;
