import Room from "../models/Room.model.js";

/* ======================================================
   GET ROOMS BY HOTEL (PUBLIC / USER)
====================================================== */
export const getRoomsByHotel = async (req, res) => {
  try {
    const rooms = await Room.find({
      hotel: req.params.hotelId,
      isActive: true,
    });

    res.status(200).json(rooms);
  } catch (error) {
    console.error("GET ROOMS (PUBLIC) ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
