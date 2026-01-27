import API from "./api";

export const fetchAdminStats = () => API.get("/admin/dashboard");

export const fetchUsers = () => API.get("/admin/users");

export const promoteUserToHost = (id) =>
  API.put(`/admin/users/${id}/promote`);

export const blockUser = (id) =>
  API.put(`/admin/users/${id}/block`);

export const deleteUser = (id) =>
  API.delete(`/admin/users/${id}`);

/* ================= HOTELS ================= */
export const fetchHotelsByHost = (hostId) =>
  API.get(`/admin/hosts/${hostId}/hotels`);

export const fetchAllHotels = () => API.get("/admin/hotels");

export const approveHotel = (id) =>
  API.put(`/admin/hotels/${id}/approve`);

export const blockHotel = (id) =>
  API.put(`/admin/hotels/${id}/block`);

export const deleteHotel = (id) =>
  API.delete(`/admin/hotels/${id}`);

