import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";


/* Layout */
import PublicLayout from "./components/layout/PublicLayout";

/* Public Pages */
import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import HotelDetails from "./pages/HotelDetails";
import MyBookings from "./pages/MyBookings";

/* Auth */
import LoginModal from "./components/auth/LoginModal";
import RegisterModal from "./components/auth/RegisterModal";

/* Common */
import ProtectedRoute from "./components/common/ProtectedRoute";

/* Host */
import HostDashboard from "./dashboard/host/HostDashboard";
import MyHotels from "./dashboard/host/MyHotels";
import Rooms from "./dashboard/host/Rooms";
import Bookings from "./dashboard/host/Bookings";
import CreateHotel from "./dashboard/host/CreateHotel";

/* Admin */
import Users from "./dashboard/admin/Users";
import Hotels from "./dashboard/admin/Hotels";
import Reports from "./dashboard/admin/Reports";


const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC + USER (WITH NAVBAR) ================= */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginModal />} />
          <Route path="/register" element={<RegisterModal />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/hotels/:id" element={<HotelDetails />} />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute roles={["user"]}>
                <MyBookings />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* ================= HOST (NO NAVBAR) ================= */}
        <Route
          path="/host"
          element={
            <ProtectedRoute roles={["host"]}>
              <HostDashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<MyHotels />} />
          <Route path="hotel" element={<CreateHotel />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="bookings" element={<Bookings />} />
        </Route>

        {/* ================= ADMIN (NO NAVBAR) ================= */}


        {/* ================= OPTIONAL 404 ================= */}
        <Route path="*" element={<h1 className="p-10">Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
