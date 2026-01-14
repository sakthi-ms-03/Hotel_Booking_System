import Hotel from "../models/Hotel.model.js";
import Room from "../models/Room.model.js";
import Booking from "../models/Booking.model.js";

/* helper */
const getHostHotel = async (hostId) => {
  return await Hotel.findOne({ owner: hostId });
};

/* ================= GET HOST ROOMS ================= */
export const getHostRooms = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ owner: req.user._id });
    if (!hotel) return res.json({ active: [], inactive: [] });

    const activeRooms = await Room.find({
      hotel: hotel._id,
      isActive: true,
    });

    const inactiveRooms = await Room.find({
      hotel: hotel._id,
      isActive: false,
    });

    res.json({
      active: activeRooms,
      inactive: inactiveRooms,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


/* ================= CREATE ROOM ================= */
export const createRoom = async (req, res) => {
  try {
    const hotel = await getHostHotel(req.user._id);
    const roomNumbers = req.body.roomNumbers
  ? JSON.parse(req.body.roomNumbers)
  : [];


    if (!hotel || !hotel.isApproved) {
      return res.status(403).json({ message: "Hotel not approved" });
    }

    const images = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];

    const room = await Room.create({
      title: req.body.title,
      price: req.body.price,
      maxPeople: req.body.maxPeople,
      description: req.body.description,
      images,
      roomNumbers,
      hotel: hotel._id,
      isActive: true,
    });

    res.status(201).json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= UPDATE ROOM ================= */
export const updateRoom = async (req, res) => {
  try {
    const hotel = await getHostHotel(req.user._id);

    const room = await Room.findOne({
      _id: req.params.id,
      hotel: hotel._id,
    });

    if (!room) return res.status(404).json({ message: "Room not found" });

    room.title = req.body.title ?? room.title;
    room.price = req.body.price ?? room.price;
    room.maxPeople = req.body.maxPeople ?? room.maxPeople;
    room.description = req.body.description ?? room.description;
    room.isActive = req.body.isActive ?? room.isActive;

    /* ✅ REMOVE IMAGES */
    if (req.body.removedImages) {
      const removed = Array.isArray(req.body.removedImages)
        ? req.body.removedImages
        : [req.body.removedImages];

      room.images = room.images.filter(
        (img) => !removed.includes(img)
      );
    }

    /* ✅ ADD NEW IMAGES */
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(
        (file) => `/uploads/${file.filename}`
      );

      room.images = [...room.images, ...newImages].slice(0, 5);
    }

    if (req.body.roomNumbers) {
      room.roomNumbers = JSON.parse(req.body.roomNumbers);
    }    

    await room.save();

    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ================= DELETE ROOM (SOFT) ================= */
export const deleteRoom = async (req, res) => {
  try {
    const hotel = await getHostHotel(req.user._id);

    const room = await Room.findOne({
      _id: req.params.id,
      hotel: hotel._id,
    });

    if (!room) return res.status(404).json({ message: "Room not found" });

    const activeBooking = await Booking.findOne({
      room: room._id,
      status: { $in: ["pending", "accepted", "checked-in"] },
    });

    if (activeBooking) {
      return res.status(400).json({
        message: "Room has active bookings",
      });
    }

    room.isActive = false;
    await room.save();

    res.json({ message: "Room deactivated" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const restoreRoom = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ owner: req.user._id });

    const room = await Room.findOne({
      _id: req.params.id,
      hotel: hotel._id,
      isActive: false,
    });

    if (!room) {
      return res.status(404).json({ message: "Room not found" });
    }

    room.isActive = true;
    await room.save();

    res.json(room);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
