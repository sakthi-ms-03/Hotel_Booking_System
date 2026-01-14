import express from "express";
import {
  getRoomsByHotel,
} from "../controllers/room.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { validateObjectId } from "../middlewares/validate.middleware.js";

const router = express.Router();

/* Public: get rooms of a hotel */
router.get("/:hotelId",protect, validateObjectId("hotelId"), getRoomsByHotel);

export default router;
