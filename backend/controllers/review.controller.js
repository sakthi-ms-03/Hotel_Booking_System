import Review from "../models/Review.model.js";
import Booking from "../models/Booking.model.js";

/* ================= ADD REVIEW ================= */
export const addReview = async (req, res) => {
  try {
    const { hotelId, rating, comment } = req.body;

    // User must have completed a booking
    const hasBooking = await Booking.findOne({
      user: req.user._id,
      hotel: hotelId,
      status: "checked-out",
    });

    if (!hasBooking) {
      return res.status(400).json({
        message: "You can review only after completed stay",
      });
    }

    const review = await Review.create({
      user: req.user._id,
      hotel: hotelId,
      rating,
      comment,
    });

    res.status(201).json({
      message: "Review added",
      review,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET HOTEL REVIEWS ================= */
export const getHotelReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      hotel: req.params.hotelId,
    }).populate("user", "name");

    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
