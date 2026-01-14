import api from "./api";

// ✅ PUBLIC: get all approved & active hotels
export const getHotels = () => api.get("/hotels");

export const getHotelById = (id) => api.get(`/hotels/${id}`);

export const searchHotels = (params) =>
    api.get("/hotels/search", { params });