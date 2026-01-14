import express from "express";
import {
  permanentlyDeleteRoom,
  getRoomsByHotelAdmin,
} from "../controllers/admin.room.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { validateObjectId } from "../middlewares/validate.middleware.js";

const router = express.Router();

/* ================= ADMIN ONLY ================= */
router.use(protect, authorizeRoles("admin"));

/* GET rooms of a hotel (active + inactive) */
router.get(
  "/hotels/:hotelId/rooms",
  validateObjectId("hotelId"),
  getRoomsByHotelAdmin
);

/* Permanently delete a room */
router.delete(
  "/rooms/:id",
  validateObjectId("id"),
  permanentlyDeleteRoom
);

export default router;
