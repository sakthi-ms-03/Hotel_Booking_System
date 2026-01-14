import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import hotelRoutes from "./routes/hotel.routes.js";
import hostRoomRoutes from "./routes/host.room.routes.js";
import roomRoutes from "./routes/room.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import reviewRoutes from "./routes/review.routes.js";
import hostRoutes from "./routes/host.routes.js";
import adminRoomRoutes from "./routes/admin.room.routes.js";


const app = express();

/* Middlewares */
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/host", hostRoutes);
app.use("/api/hotels", hotelRoutes);
app.use("/api/host/rooms", hostRoomRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/admin", adminRoomRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/reviews", reviewRoutes);


/* Health Check */
app.get("/", (req, res) => {
  res.json({ message: "Backend API is running 🚀" });
});

export default app;
