import Hotel from "../models/Hotel.model.js";
import Room from "../models/Room.model.js";
import Booking from "../models/Booking.model.js";

/* ================= GET MY HOTEL ================= */
export const getMyHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({ owner: req.user.id });
    if (!hotel) return res.status(404).json(null);
    res.status(200).json(hotel);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


/* ================= CREATE HOTEL ================= */
export const createHotel = async (req, res) => {
  try {
    if (!req.user.isHostVerified) {
      return res.status(403).json({
        message: "Host verification pending",
      });
    }

    const existingHotel = await Hotel.findOne({
      owner: req.user._id,
    });

    if (existingHotel) {
      return res.status(400).json({
        message: "Host can create only one hotel",
      });
    }

    // ✅ STORE IMAGE PATHS INTO `images`
    const images = req.files
      ? req.files.map((file) => `/uploads/${file.filename}`)
      : [];

    const hotel = await Hotel.create({
      name: req.body.name,
      city: req.body.city,
      address: req.body.address,
      description: req.body.description,
      caption: req.body.caption || "",
      price: Number(req.body.price),
      amenities: req.body.amenities || [],
      images, // ✅ FIXED
      owner: req.user._id,
      isApproved: false,
      isActive: true,
    });

    res.status(201).json({
      message: "Hotel created, waiting for admin approval",
      hotel,
    });
  } catch (error) {
    console.error("CREATE HOTEL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= UPDATE HOTEL ================= */
export const updateHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findOne({
      _id: req.params.id,
      owner: req.user._id,
    });

    if (!hotel) {
      return res.status(404).json({
        message: "Hotel not found or not owned by you",
      });
    }

    // Update fields
    hotel.name = req.body.name ?? hotel.name;
    hotel.city = req.body.city ?? hotel.city;
    hotel.caption = req.body.caption ?? hotel.caption;
    hotel.price = req.body.price ?? hotel.price;
    hotel.address = req.body.address ?? hotel.address;
    hotel.description = req.body.description ?? hotel.description;
    hotel.amenities = req.body.amenities ?? hotel.amenities;

    // 🔥 REMOVE DELETED IMAGES
    if (req.body.removedImages) {
      const removed = Array.isArray(req.body.removedImages)
        ? req.body.removedImages
        : [req.body.removedImages];

      hotel.images = hotel.images.filter(
        (img) => !removed.includes(img)
      );
    }

    // 🔥 ADD NEW IMAGES
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(
        (file) => `/uploads/${file.filename}`
      );
      hotel.images.push(...newImages);
    }

    await hotel.save();

    res.status(200).json({
      message: "Hotel updated successfully",
      hotel,
    });
  } catch (error) {
    console.error("UPDATE HOTEL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
