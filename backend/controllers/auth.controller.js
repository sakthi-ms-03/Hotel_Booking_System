import User from "../models/User.model.js";
import generateToken from "../utils/generateToken.js";

/* ================= REGISTER ================= */
export const registerUser = async (req, res) => {
    try {
      const { name, email, phone, password, role } = req.body;
  
      if (!name || !email || !phone || !password) {
        return res.status(400).json({ message: "All fields are required" });
      }
  
      const emailExists = await User.findOne({ email });
      if (emailExists) {
        return res.status(400).json({ message: "Email already exists" });
      }
  
      const phoneExists = await User.findOne({ phone });
      if (phoneExists) {
        return res.status(400).json({ message: "Phone number already exists" });
      }
  
      const user = await User.create({
        name,
        email,
        phone,
        password,
        role,
      });
  
      res.status(201).json({
        message: "User registered successfully",
        token: generateToken(user),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("REGISTER ERROR:", error);
      res.status(500).json({ message: error.message });
    }
  };
  
/* ================= LOGIN ================= */
export const loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
  
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password required" });
      }
  
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      // 🔴 BLOCKED USER CHECK (IMPORTANT)
      if (!user.isActive) {
        return res.status(403).json({
          message: "Your account has been blocked. Please contact admin.",
        });
      }
  
      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      res.status(200).json({
        message: "Login successful",
        token: generateToken(user),
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
      });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  };
  