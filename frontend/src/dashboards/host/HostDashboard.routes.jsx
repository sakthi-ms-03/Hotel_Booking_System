import HostLayout from "@/layouts/host/HostLayout";

/* ===== HOST PAGES ===== */
import HostDashboard from "./HostDashboard";
import MyBookings from "./MyBookings";
import RoomsManagement from "./RoomsManagement";
import Availability from "./Availability";
import Guests from "./Guests";
import Earnings from "./Earnings";
import Reviews from "./Reviews";
import HotelProfile from "./HotelProfile";

const HostDashboardRoutes = {
  path: "/host",
  element: <HostLayout />,
  children: [
    { index: true, element: <HostDashboard /> },

    /* PROPERTY */
    { path: "hotels", element: <HotelProfile /> },
    { path: "rooms", element: <RoomsManagement /> },
    { path: "availability", element: <Availability /> },

    /* BOOKINGS & GUESTS */
    { path: "bookings", element: <MyBookings /> },
    { path: "guests", element: <Guests /> },

    /* REVENUE */
    { path: "earnings", element: <Earnings /> },
    { path: "reviews", element: <Reviews /> },

    /* FUTURE */
    { path: "settings", element: <HostDashboard /> },
    { path: "support", element: <HostDashboard /> },
  ],
};

export default HostDashboardRoutes;
