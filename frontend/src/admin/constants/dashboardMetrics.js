import {
  FaUsers,
  FaHotel,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";

export const DASHBOARD_METRICS = [
  {
    key: "users",
    title: "Total Users",
    icon: FaUsers,
    format: "number",
  },
  {
    key: "hotels",
    title: "Active Hotels",
    icon: FaHotel,
    format: "number",
  },
  {
    key: "bookings",
    title: "Bookings",
    icon: FaClipboardList,
    format: "number",
  },
  {
    key: "revenue",
    title: "Revenue",
    icon: FaMoneyBillWave,
    format: "currency",
  },
];
