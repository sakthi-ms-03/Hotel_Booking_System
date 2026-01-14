import mongoose from "mongoose";

const hotelSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    city: {
      type: String,
      required: true,
      lowercase: true,
    },

    address: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    images: {
      type: [String],
    },

    caption: { type: String, default: "" },

    price: { type: Number, required: true, min: 0 },

    amenities: {
      type: [String],
    },

    rating: {
      type: Number,
      default: 4.5,
    },
    reviews: {
      type: Number,
      default: 0,
    },

    isApproved: {
      type: Boolean,
      default: false, // Admin approval required
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Hotel", hotelSchema);
