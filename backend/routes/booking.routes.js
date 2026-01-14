import express from "express";
import {
  createBooking,
  cancelBooking,
  getHostBookings,
  updateBookingStatusByHost,
  getUserBookings,
  updateCheckInOutStatus,
} from "../controllers/booking.controller.js";

import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import {
  validateBody,
  validateObjectId,
} from "../middlewares/validate.middleware.js";

const router = express.Router();

/* ================= USER ROUTES ================= */
router.get(
  "/my",
  protect,
  authorizeRoles("user"),
  getUserBookings
);

router.post(
  "/",
  protect,
  authorizeRoles("user"),
  validateBody([
    "roomId",
    "roomNumber",
    "checkInDate",
    "checkOutDate",
    "totalPrice",
  ]),
  createBooking
);

router.put(
  "/:id/cancel",
  protect,
  authorizeRoles("user"),
  validateObjectId("id"),
  cancelBooking
);


/* ================= HOST ROUTES ================= */

router.get(
  "/host",
  protect,
  authorizeRoles("host"),
  getHostBookings
);

router.put(
  "/host/:id/status",
  protect,
  authorizeRoles("host"),
  validateObjectId("id"),
  validateBody(["status"]),
  updateBookingStatusByHost
);

router.put(
  "/host/:id/check",
  protect,
  authorizeRoles("host"),
  validateObjectId("id"),
  validateBody(["status"]),
  updateCheckInOutStatus
);

export default router;
