import express from "express";
import {
  getHostRooms,
  createRoom,
  updateRoom,
  deleteRoom,
  restoreRoom,
} from "../controllers/host.room.controller.js";
import { upload } from "../middlewares/upload.middleware.js";
import { protect } from "../middlewares/auth.middleware.js";
import { authorizeRoles } from "../middlewares/role.middleware.js";
import { validateBody, validateObjectId } from "../middlewares/validate.middleware.js";

const router = express.Router();

router.use(protect, authorizeRoles("host"));

router.get("/", getHostRooms);
router.post("/", validateBody(["title", "price", "maxPeople"]), upload.array("images", 5), createRoom);
router.put("/:id", validateObjectId("id"), upload.array("images", 5), updateRoom);
router.delete("/:id", validateObjectId("id"), deleteRoom);
router.put("/restore/:id", restoreRoom);

export default router;
