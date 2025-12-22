import express from "express";
import User from "../models/user.js";
import Ticket from "../models/Ticket.js";
import { requireAuth, requireRole } from "../middleware/auth.js";


const router = express.Router();

// GET all tickets
router.get("/tickets", async (req, res) => {
  const tickets = await Ticket.find({}).populate("assigned_employee");
  res.json(tickets);
});

//Getting an employee details in admin dashboard
router.get("/employees", async (req, res) => {
  try {
    const employees = await User.find({ role: "employee" });
    res.json(employees);
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ASSIGN ticket
router.put("/tickets/:id/assign", async (req, res) => {
  const { employeeId } = req.body;

  const updated = await Ticket.findByIdAndUpdate(
    req.params.id,
    { assigned_employee: employeeId, status: "in_progress" },
    { new: true }
  );

  res.json(updated);
});
router.get("/stats", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const totalEmployees = await User.countDocuments({ role: "employee" });
    const totalTickets = await Ticket.countDocuments();
    const openTickets = await Ticket.countDocuments({ status: "open" });

    res.json({
      users: totalUsers,
      employees: totalEmployees,
      tickets: totalTickets,
      openTickets: openTickets
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error fetching stats" });
  }
});

export default router;
