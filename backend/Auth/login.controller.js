import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../User/model/User.model.js";
import Admin from "../Admin/model/Admin.model.js";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key-change-in-production";

/**
 * Login Controller
 * Handles login for both users and admins based on role
 * Generates JWT token and stores it in cookie
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }

    // Search both collections in parallel
    const [admin, user] = await Promise.all([
      Admin.findOne({ email }).select("+password"),
      User.findOne({ email }).select("+password")
    ]);

    let loggedInUser = null;
    let role = null;



    if (admin) {
      loggedInUser = admin;
      role = "admin";
    } else if (user) {
      loggedInUser = user;
      role = "user";
    } else {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, loggedInUser?.password);


    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    // Generate JWT
    const token = jwt.sign(
      { userId: loggedInUser._id, email: loggedInUser.email, role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // Return user info
    res.status(200).json({
      message: "Login successful",
      user: {
        id: loggedInUser._id,
        name: loggedInUser.name,
        email: loggedInUser.email,
        role,
      },
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Login failed", details: error.message });
  }
};