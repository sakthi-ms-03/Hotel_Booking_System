import express from "express";
import {
  getAllUsers,
  blockUser,
  adminDashboard,
  promoteToHost,
  deleteUser,
  getAllHotels,
  approveHotel,
  blockHotel,
  deleteHotel,
  getHotelsByHost,
  getAllBookings,
} from "../controllers/admin.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { validateObjectId } from "../middlewares/validate.middleware.js";

const router = express.Router();

/* ================= ADMIN DASHBOARD ================= */
router.get(
  "/dashboard",
  protect,
  authorizeRoles("admin"),
  adminDashboard
);

/* ================= USERS ================= */

/* Get all users */
router.get(
  "/users",
  protect,
  authorizeRoles("admin"),
  getAllUsers
);

/* Block / Unblock user (toggle) */
router.put(
  "/users/:id/block",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  blockUser
);

/* Promote user to host */
router.put(
  "/users/:id/promote",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  promoteToHost
);

/* Delete user */
router.delete(
  "/users/:id",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  deleteUser
);

/* HOTELS */
router.get("/hotels", protect, authorizeRoles("admin"), getAllHotels);

/* ================= HOST HOTELS ================= */
router.get(
  "/hosts/:hostId/hotels",
  protect,
  authorizeRoles("admin"),
  validateObjectId("hostId"),
  getHotelsByHost
);

router.put(
  "/hotels/:id/approve",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  approveHotel
);

router.put(
  "/hotels/:id/block",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  blockHotel
);

router.delete(
  "/hotels/:id",
  protect,
  authorizeRoles("admin"),
  validateObjectId("id"),
  deleteHotel
);

/* ================= BOOKINGS ================= */
router.get(
  "/bookings",
  protect,
  authorizeRoles("admin"),
  getAllBookings
);

export default router;
