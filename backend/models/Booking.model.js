import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      immutable: true,
    },

    hotel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hotel",
      required: true,
      immutable: true,
    },

    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
      immutable: true,
    },

    roomNumber: {
      type: String,
      required: true,
      immutable: true,
    },

    checkInDate: {
      type: Date,
      required: true,
      immutable: true,
    },

    checkOutDate: {
      type: Date,
      required: true,
      immutable: true,
    },

    guests: {
      adults: {
        type: Number,
        required: true,
        min: 1,
        default: 1,
      },
      children: {
        type: Number,
        min: 0,
        default: 0,
      },
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0,
      immutable: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "rejected",
        "checked-in",
        "checked-out",
        "cancelled",
        "completed",
      ],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "refunded"],
      default: "pending",
    },
  },
  { timestamps: true }
);

/* Optimized index for availability & dashboards */
bookingSchema.index({
  room: 1,
  status: 1,
  checkInDate: 1,
  checkOutDate: 1,
});

export default mongoose.model("Booking", bookingSchema);
