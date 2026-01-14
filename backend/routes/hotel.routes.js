import express from "express";
import {
  getHotelById,
  getHotels,
  searchHotels,
} from "../controllers/hotel.controller.js";

const router = express.Router();

/* Get all approved hotels (Public) */
router.get("/search", searchHotels);
router.get("/", getHotels);
router.get("/:id", getHotelById);

export default router;
