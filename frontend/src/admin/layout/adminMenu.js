import {
  FaChartPie,
  FaUsers,
  FaUserTie,
  FaHotel,
  FaClipboardList,
  FaMoneyBillWave,
  FaChartLine,
  FaStar,
  FaCog,
} from "react-icons/fa";

const adminMenu = [
  { label: "Dashboard", path: "/admin", icon: FaChartPie },
  { label: "Users", path: "/admin/users", icon: FaUsers },
  { label: "Hosts", path: "/admin/hosts", icon: FaUserTie },
  { label: "Hotels", path: "/admin/hotels", icon: FaHotel },
  { label: "Bookings", path: "/admin/bookings", icon: FaClipboardList },
  { label: "Payments", path: "/admin/payments", icon: FaMoneyBillWave },
  { label: "Analytics", path: "/admin/analytics", icon: FaChartLine },
  { label: "Reviews", path: "/admin/reviews", icon: FaStar },
  { label: "Settings", path: "/admin/settings", icon: FaCog },
];

export default adminMenu;
