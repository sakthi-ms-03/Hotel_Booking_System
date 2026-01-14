import Hotel from "../models/Hotel.model.js";
import mongoose from "mongoose";
import Room from "../models/Room.model.js";
import Booking from "../models/Booking.model.js";


/* ================= GET ALL APPROVED HOTELS (PUBLIC) ================= */
export const getHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find(
      { isApproved: true, isActive: true },
      "name city images"
    ).lean();

    // NORMALIZE IMAGE PATHS
    const normalizedHotels = hotels.map((hotel) => ({
      ...hotel,
      images: hotel.images?.map((img) =>
        img.startsWith("/") ? img.substring(1) : img
      ),
    }));

    res.status(200).json(normalizedHotels);
  } catch (error) {
    console.error("GET HOTELS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET SINGLE HOTEL ================= */
export const getHotelById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid hotel ID" });
    }

    const hotel = await Hotel.findById(req.params.id).lean();

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    const rooms = await Room.find({ hotel: hotel._id }).lean();

    res.status(200).json({
      ...hotel,
      rooms,
    });
  } catch (err) {
    console.error("HOTEL DETAILS ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};

/* ================= SEARCH HOTELS (SAFE & FINAL) ================= */
export const searchHotels = async (req, res) => {
  try {
    const {
      city,
      minPrice,
      maxPrice,
      // explicitly ignore these ↓↓↓
      startDate,
      endDate,
      adults,
      children,
    } = req.query;

    if (!city) {
      return res.status(400).json({ message: "City is required" });
    }

    const query = {
      city: city.trim().toLowerCase(),
      isApproved: true,
      isActive: true,
    };

    /* ---------- PRICE FILTER (100% SAFE) ---------- */
    const min = Number(minPrice);
    const max = Number(maxPrice);

    if (Number.isFinite(min) || Number.isFinite(max)) {
      query.price = {};
      if (Number.isFinite(min)) query.price.$gte = min;
      if (Number.isFinite(max)) query.price.$lte = max;
    }

    /* ---------- FETCH HOTELS ---------- */
    const hotels = await Hotel.find(query).lean();

    const formattedHotels = hotels.map((hotel) => ({
      _id: hotel._id,
      title: hotel.name,
      subtitle: `Stay in ${hotel.city}`,
      rating: hotel.rating,
      reviews: hotel.reviews,
      price: hotel.price || 0,
      image: hotel.images?.[0] || null,
      amenities: hotel.amenities,
      location: hotel.location,
    }));

    return res.status(200).json({ hotels: formattedHotels });
  } catch (error) {
    console.error("SEARCH HOTELS ERROR (FULL):", error);
    return res.status(500).json({ message: "Search failed" });
  }
};


