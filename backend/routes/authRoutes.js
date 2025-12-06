// at top of file
import express from "express";
import bcrypt from "bcrypt";             // <- ensure this is bcrypt (native)
import jwt from "jsonwebtoken";
import User from "../models/user.js";

const router = express.Router();

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("LOGIN ATTEMPT:", { email, password });

    if (!email || !password) {
      console.log("Missing email or password in request body");
      return res.status(400).json({ message: "Email & password required" });
    }

    const user = await User.findOne({ email }).lean();
    console.log("USER FOUND:", user ? {
      _id: user._id?.toString?.(),
      email: user.email,
      passwordHash: user.password?.slice(0, 30) + "...", // short preview
      role: user.role
    } : null);

    if (!user) return res.status(400).json({ message: "User not found" });

    // Use both async and sync check for visibility
    let match = false;
    try {
      match = await bcrypt.compare(password, user.password);
      console.log("bcrypt.compare result:", match);
    } catch (err) {
      console.error("bcrypt.compare threw:", err);
      // fallback to sync (still using native bcrypt)
      try {
        match = bcrypt.compareSync(password, user.password);
        console.log("bcrypt.compareSync result:", match);
      } catch (err2) {
        console.error("bcrypt.compareSync threw:", err2);
      }
    }

    if (!match) {
      console.log("Password mismatch for", email);
      return res.status(400).json({ message: "Invalid password" });
    }

    // success -> issue token
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );
    res.json({
      message: "Login successful",
      token,
      role: user.role,
      user_id: user._id,
      name: user.name

    })
  
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    if (!["user", "employee"].includes(role)) {
      return res.status(400).json({ message: "Invalid role selection" });
    }

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "Email already registered" });

    const bcrypt = await import("bcrypt");
    const hash = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hash,
      role,
    });

    res.json({ message: "Signup successful", user: newUser });
  } catch (err) {
    console.log("SIGNUP ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});



export default router;
