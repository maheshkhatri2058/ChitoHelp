import express from "express";
import Ticket from "../models/Ticket.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();

// Get tickets assigned to the logged-in employee
router.get("/tickets", requireAuth, requireRole("employee"), async (req, res) => {
  try {
    const employeeId = req.user._id; // FIXED ✔

    const tickets = await Ticket.find({ assigned_employee: employeeId })
      .sort({ createdAt: -1 });

    res.json(tickets);
  } catch (err) {
    console.error("Error fetching employee tickets:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update ticket status by employee
router.put("/tickets/:id/status", requireAuth, requireRole("employee"), async (req, res) => {
  const { status, solution } = req.body;

  try {
    const updated = await Ticket.findByIdAndUpdate(
      req.params.id,
      { status, solution },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error("Error updating ticket status:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
