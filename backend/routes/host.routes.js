import express from "express";
import {
  createHotel,
  getMyHotel,
  updateHotel,
} from "../controllers/host.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { validateObjectId } from "../middlewares/validate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

/* ================= HOTEL ================= */

// Get logged-in host's hotel
router.get(
  "/my-hotel",
  protect,
  authorizeRoles("host"),
  getMyHotel
);

// Create hotel (only one)
router.post(
  "/hotel",
  protect,
  authorizeRoles("host"),
  upload.array("photos", 5),
  createHotel
);

// Update hotel
router.put(
  "/hotel/:id",
  protect,
  authorizeRoles("host"),
  validateObjectId("id"),
  upload.array("photos", 5),
  updateHotel
);

export default router;
