import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    ticket_id: String,
    user_id: String,
    question: String,
    category: String,
    status: { type: String, default: "open" },
    assigned_employee: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

export default mongoose.model("Ticket", ticketSchema);
