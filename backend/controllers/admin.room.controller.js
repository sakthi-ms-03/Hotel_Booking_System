import Room from "../models/Room.model.js";
import Booking from "../models/Booking.model.js";
import Hotel from "../models/Hotel.model.js";

/* ======================================================
   ADMIN: GET ROOMS BY HOTEL (ACTIVE + INACTIVE)
====================================================== */
export const getRoomsByHotelAdmin = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.hotelId);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const rooms = await Room.find({ hotel: hotel._id });

    res.status(200).json({
      active: rooms.filter((r) => r.isActive),
      inactive: rooms.filter((r) => !r.isActive),
    });
  } catch (err) {
    console.error("ADMIN GET ROOMS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ======================================================
   ADMIN: PERMANENTLY DELETE ROOM
====================================================== */
export const permanentlyDeleteRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    // 🚫 Block delete if any booking exists (PAST or PRESENT)
    const hasBookings = await Booking.findOne({ room: room._id });

    if (hasBookings) {
      return res.status(400).json({
        message: "Cannot permanently delete room with booking history",
      });
    }

    await room.deleteOne();

    res.status(200).json({
      message: "Room permanently deleted by admin",
    });
  } catch (err) {
    console.error("ADMIN DELETE ROOM ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};
