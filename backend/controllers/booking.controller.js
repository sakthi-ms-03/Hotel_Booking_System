import Booking from "../models/Booking.model.js";
import Room from "../models/Room.model.js";
import Hotel from "../models/Hotel.model.js";
import { getDatesInRange } from "../utils/date.js";

/* ======================================================
   USER: CREATE BOOKING
====================================================== */
export const createBooking = async (req, res) => {
  try {
    const {
      roomId,
      roomNumber,
      checkInDate,
      checkOutDate,
      totalPrice,
      guests = { adults: 1, children: 0 },
    } = req.body;

    /* -------- BASIC VALIDATION -------- */
    if (
      !roomId ||
      roomNumber === undefined ||
      !checkInDate ||
      !checkOutDate ||
      !totalPrice
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);

    if (isNaN(checkIn) || isNaN(checkOut)) {
      return res.status(400).json({ message: "Invalid date format" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (checkIn < today) {
      return res.status(400).json({ message: "Cannot book past dates" });
    }

    if (checkIn >= checkOut) {
      return res.status(400).json({
        message: "Check-out must be after check-in",
      });
    }

    /* -------- ROOM CHECK -------- */
    const room = await Room.findOne({
      _id: roomId,
      isActive: true,
    });

    if (!room) {
      return res.status(404).json({ message: "Room not available" });
    }

    /* -------- ROOM NUMBER VALIDATION -------- */
    const roomNumberDoc = room.roomNumbers.find(
      (rn) => rn.number === roomNumber
    );

    if (!roomNumberDoc) {
      return res.status(400).json({
        message: "Invalid room number for selected room",
      });
    }

    /* -------- HOTEL CHECK -------- */
    const hotel = await Hotel.findById(room.hotel);

    if (!hotel || !hotel.isApproved || !hotel.isActive) {
      return res.status(400).json({
        message: "Hotel is not available for booking",
      });
    }

    /* -------- OVERLAP CHECK (BOOKINGS) -------- */
    const overlappingBooking = await Booking.findOne({
      room: roomId,
      roomNumber,
      status: { $nin: ["cancelled", "rejected"] },
      checkInDate: { $lt: checkOut },
      checkOutDate: { $gt: checkIn },
    });

    if (overlappingBooking) {
      return res.status(409).json({
        message: "Room already booked for selected dates",
      });
    }

    /* -------- DATE RANGE (USING UTILITY) -------- */
    const datesToBlock = getDatesInRange(checkIn, checkOut);

    /* -------- OVERLAP CHECK (ROOM UNAVAILABLE DATES) -------- */
    const hasUnavailableDates = roomNumberDoc.unavailableDates?.some(
      (date) =>
        datesToBlock.some(
          (d) =>
            new Date(d).toDateString() ===
            new Date(date).toDateString()
        )
    );

    if (hasUnavailableDates) {
      return res.status(409).json({
        message: "Room not available for selected dates",
      });
    }

    /* -------- CREATE BOOKING -------- */
    const booking = await Booking.create({
      user: req.user._id,
      hotel: room.hotel,
      room: roomId,
      roomNumber,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      guests,
      totalPrice,
      status: "pending",
      paymentStatus: "pending",
    });

    /* -------- BLOCK ROOM DATES -------- */
    await Room.updateOne(
      {
        _id: roomId,
        "roomNumbers.number": roomNumber,
      },
      {
        $push: {
          "roomNumbers.$.unavailableDates": {
            $each: datesToBlock,
          },
        },
      }
    );

    return res.status(201).json({
      message: "Booking request sent to host",
      booking,
    });
  } catch (error) {
    console.error("BOOKING ERROR:", error);
    return res.status(500).json({ message: "Booking failed" });
  }
};

/* ======================================================
   USER: CANCEL BOOKING
====================================================== */
export const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (["cancelled", "rejected"].includes(booking.status)) {
      return res.status(400).json({
        message: "Booking already cancelled or rejected",
      });
    }

    // ✅ ONLY THIS IS NEEDED
    booking.status = "cancelled";
    await booking.save();

    // ❌ NO Room.updateOne
    // ❌ NO unavailableDates logic

    res.status(200).json({
      message: "Booking cancelled successfully",
    });
  } catch (error) {
    console.error("CANCEL BOOKING ERROR:", error);
    res.status(500).json({ message: "Cancellation failed" });
  }
};


/* ======================================================
   USER: GET MY BOOKINGS
====================================================== */
export const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate("hotel", "name city")
      .populate("room", "title price")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};


/* ======================================================
   HOST: VIEW OWN HOTEL BOOKINGS
====================================================== */
export const getHostBookings = async (req, res) => {
  try {
    const hotels = await Hotel.find({ owner: req.user._id }).select("_id");

    const hotelIds = hotels.map((h) => h._id);

    const bookings = await Booking.find({
      hotel: { $in: hotelIds },
    })
      .populate("user", "name email phone")
      .populate("room", "title")
      .sort({ createdAt: -1 });

    res.status(200).json(bookings);
  } catch (error) {
    console.error("HOST BOOKINGS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch bookings" });
  }
};
/* ======================================================
   HOST: CHECK-IN / CHECK-OUT
====================================================== */
export const updateCheckInOutStatus = async (req, res) => {
  try {
    const { status } = req.body; // checked-in | checked-out

    if (!["checked-in", "checked-out"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const booking = await Booking.findById(req.params.id).populate("hotel");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.hotel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (
      (status === "checked-in" && booking.status !== "accepted") ||
      (status === "checked-out" && booking.status !== "checked-in")
    ) {
      return res.status(400).json({
        message: "Invalid booking status transition",
      });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      message: `Booking ${status} successfully`,
      booking,
    });
  } catch (error) {
    console.error("CHECK-IN/OUT ERROR:", error);
    res.status(500).json({ message: "Operation failed" });
  }
};

/* ======================================================
   HOST: ACCEPT / REJECT BOOKING
====================================================== */
export const updateBookingStatusByHost = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        message: "Status must be accepted or rejected",
      });
    }

    const booking = await Booking.findById(req.params.id).populate("hotel");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    /* -------- OWNERSHIP CHECK -------- */
    if (booking.hotel.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (booking.status !== "pending") {
      return res.status(400).json({
        message: "Booking already processed",
      });
    }

    booking.status = status;
    await booking.save();

    res.status(200).json({
      message: `Booking ${status} successfully`,
      booking,
    });
  } catch (error) {
    console.error("HOST BOOKING UPDATE ERROR:", error);
    res.status(500).json({ message: "Update failed" });
  }
};
