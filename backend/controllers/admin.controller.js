import User from "../models/User.model.js";
import Hotel from "../models/Hotel.model.js";
import Booking from "../models/Booking.model.js";

/* ================= GET ALL USERS ================= */
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    console.error("GET USERS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= BLOCK / UNBLOCK USER (TOGGLE) ================= */
export const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🔁 TOGGLE ACTIVE STATUS
    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      message: user.isActive
        ? "User unblocked successfully"
        : "User blocked successfully",
      isActive: user.isActive,
    });
  } catch (error) {
    console.error("BLOCK USER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE USER ================= */
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 🚫 Prevent deleting admin (safety)
    if (user.role === "admin") {
      return res
        .status(403)
        .json({ message: "Admin user cannot be deleted" });
    }

    await user.deleteOne();

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= ADMIN DASHBOARD ================= */
export const adminDashboard = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const hotels = await Hotel.countDocuments();
    const bookings = await Booking.countDocuments();

    res.status(200).json({
      users,
      hotels,
      bookings,
    });
  } catch (error) {
    console.error("ADMIN DASHBOARD ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= PROMOTE USER TO HOST ================= */
export const promoteToHost = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "host") {
      return res.status(400).json({ message: "User is already a host" });
    }

    if (!user.isActive) {
      return res.status(400).json({
        message: "Inactive user cannot be promoted",
      });
    }

    user.role = "host";
    user.isHostVerified = true;
    await user.save();

    res.status(200).json({
      message: "User promoted to host successfully",
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("PROMOTE HOST ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET ALL HOTELS ================= */
export const getAllHotels = async (req, res) => {
  try {
    const hotels = await Hotel.find();
    res.status(200).json(hotels);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= APPROVE HOTEL ================= */
export const approveHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    hotel.isApproved = true;
    await hotel.save();

    res.status(200).json({ message: "Hotel approved successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= BLOCK / UNBLOCK HOTEL ================= */
export const blockHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    hotel.isActive = !hotel.isActive;
    await hotel.save();

    res.status(200).json({
      message: hotel.isActive
        ? "Hotel unblocked successfully"
        : "Hotel blocked successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE HOTEL ================= */
export const deleteHotel = async (req, res) => {
  try {
    const hotel = await Hotel.findById(req.params.id);

    if (!hotel) {
      return res.status(404).json({ message: "Hotel not found" });
    }

    // 🔥 DELETE IMAGES FROM UPLOADS FOLDER
    if (hotel.images?.length) {
      hotel.images.forEach((imgPath) => {
        const fullPath = path.join(process.cwd(), imgPath);

        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      });
    }

    await hotel.deleteOne();

    res.status(200).json({ message: "Hotel and images deleted successfully" });
  } catch (error) {
    console.error("DELETE HOTEL ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};
