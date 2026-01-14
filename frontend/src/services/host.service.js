import API from "./api";

/* ================= HOTEL ================= */
export const getMyHotel = () => API.get("/host/my-hotel");
export const createHotel = (data) => API.post("/host/hotel", data);
export const updateHotel = (id, data) =>
  API.put(`/host/hotel/${id}`, data);

/* ================= ROOMS ================= */
export const getHostRooms = () => API.get("/host/rooms");
export const createRoom = (data) => API.post("/host/rooms", data);
export const updateRoom = (id, data) =>
  API.put(`/host/rooms/${id}`, data);
export const deleteRoom = (id) =>
  API.delete(`/host/rooms/${id}`);
export const restoreRoom = (id) =>
  API.put(`/host/rooms/restore/${id}`);

/* ================= BOOKINGS ================= */
export const getHostBookings = () => API.get("/bookings/host");
export const updateBookingStatus = (id, status) =>
  API.put(`/bookings/host/${id}/status`, { status });
