import api from "./api";

/**
 * HOST ROOM SERVICES
 * JWT auto-attached
 */

/* Get all rooms of logged-in host (ONE hotel) */
const getHostRooms = async () => {
  const res = await api.get("/host/rooms");
  return res.data;
};

/* Create room (host hotel auto-detected) */
const createRoom = async (roomData) => {
  const res = await api.post("/host/rooms", roomData);
  return res.data;
};

/* Update room */
const updateRoom = async (roomId, roomData) => {
  const res = await api.put(`/host/rooms/${roomId}`, roomData);
  return res.data;
};

/* Delete (soft) room */
const deleteRoom = async (roomId) => {
  const res = await api.delete(`/host/rooms/${roomId}`);
  return res.data;
};

/* PUBLIC – get rooms of a hotel (users) */
const getRoomsByHotel = async (hotelId) => {
  const res = await api.get(`/rooms/${hotelId}`);
  return res.data;
};

export default {
  getHostRooms,
  getRoomsByHotel,
  createRoom,
  updateRoom,
  deleteRoom,
};
