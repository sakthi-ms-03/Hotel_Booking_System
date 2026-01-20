import {
  FaChartBar,
  FaHotel,
  FaBed,
  FaCalendarAlt,
  FaClipboardList,
  FaMoneyBillWave,
  FaStar,
  FaUserFriends,
  FaCog,
  FaLifeRing,
} from "react-icons/fa";

const hostMenu = [
  /* ===== OVERVIEW ===== */
  {
    label: "Dashboard",
    path: "/host",
    icon: FaChartBar,
  },

  /* ===== PROPERTY MANAGEMENT ===== */
  {
    label: "Hotel Profile",
    path: "/host/hotels",
    icon: FaHotel,
  },
  {
    label: "Rooms",
    path: "/host/rooms",
    icon: FaBed,
  },
  {
    label: "Availability",
    path: "/host/availability",
    icon: FaCalendarAlt,
  },

  /* ===== BOOKINGS & GUESTS ===== */
  {
    label: "Bookings",
    path: "/host/bookings",
    icon: FaClipboardList,
  },
  {
    label: "Guests",
    path: "/host/guests",
    icon: FaUserFriends,
  },

  /* ===== REVENUE & REPUTATION ===== */
  {
    label: "Earnings",
    path: "/host/earnings",
    icon: FaMoneyBillWave,
  },
  {
    label: "Reviews",
    path: "/host/reviews",
    icon: FaStar,
  },

  /* ===== SETTINGS & SUPPORT ===== */
  {
    label: "Settings",
    path: "/host/settings",
    icon: FaCog,
  },
  {
    label: "Support",
    path: "/host/support",
    icon: FaLifeRing,
  },
];

export default hostMenu;
