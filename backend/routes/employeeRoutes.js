import express from "express";
import Ticket from "../models/Ticket.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();

router.get("/tickets", requireAuth, requireRole("employee"), async (req, res) => {
  const employeeId = req.user.employeeRef;

  const tickets = await Ticket.find({ assigned_employee: employeeId });
  res.json(tickets);
});

router.put("/tickets/:id/status", requireAuth, requireRole("employee"), async (req, res) => {
  const { status, solution } = req.body;

  const updated = await Ticket.findByIdAndUpdate(
    req.params.id,
    { status, solution },
    { new: true }
  );

  res.json(updated);
});

export default router;
