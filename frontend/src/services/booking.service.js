import api from "./api";

/* ======================================================
   USER BOOKINGS
====================================================== */

// Create a new booking
export const createBooking = async (bookingData) => {
  const res = await api.post("/bookings", bookingData);
  return res.data;
};

// Get logged-in user's bookings
export const getMyBookings = async () => {
  const res = await api.get("/bookings/my");
  return res.data;
};

// ✅ FIXED URL (MATCHES BACKEND)
export const cancelBooking = async (bookingId) => {
  const res = await api.put(`/bookings/${bookingId}/cancel`);
  return res.data;
};


/* ======================================================
   HOST BOOKINGS
====================================================== */

// Get bookings for host's hotels
export const getHostBookings = async () => {
  const res = await api.get("/bookings/host");
  return res.data;
};

// Accept / Reject booking (HOST)
export const updateBookingStatus = async (bookingId, status) => {
  const res = await api.put(`/bookings/host/${bookingId}/status`, {
    status, // accepted | rejected
  });
  return res.data;
};

// Check-in / Check-out booking (HOST)
export const updateCheckInOutStatus = async (bookingId, status) => {
  const res = await api.put(`/bookings/host/${bookingId}/check`, {
    status, // checked-in | checked-out
  });
  return res.data;
};
