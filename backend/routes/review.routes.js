import express from "express";
import {
  addReview,
  getHotelReviews,
} from "../controllers/review.controller.js";

import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

/* Add review (User only) */
router.post("/", protect, addReview);

/* Get reviews for a hotel (Public) */
router.get("/:hotelId", getHotelReviews);

export default router;
