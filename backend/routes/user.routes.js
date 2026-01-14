import express from "express";
import {
  getUserProfile,
  updateUserProfile,
  getUserBookings,
} from "../controllers/user.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

/* Get profile */
router.get("/profile", protect, getUserProfile);

/* Update profile */
router.put("/profile", protect, updateUserProfile);

/* Get booking history */
router.get("/bookings", protect, getUserBookings);

export default router;
