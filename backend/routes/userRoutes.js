import express from "express";
import Ticket from "../models/Ticket.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();

// Get tickets of logged-in user
router.get("/tickets", requireAuth, requireRole("user"), async (req, res) => {
  try {
    const tickets = await Ticket.find({ user_id: req.user._id })
      .populate("assigned_employee", "name email");

    res.json(tickets);
  } catch (err) {
    console.error("User tickets fetch error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
