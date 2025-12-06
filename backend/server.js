import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import adminRoutes from "./routes/adminroutes.js";
import Employee from "./models/Employee.js";
import Ticket from "./models/Ticket.js";
import { getRAGAnswer } from "./rag.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js"
import userRoutes from "./routes/userRoutes.js";



dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// ------------------ MongoDB Connection ------------------
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ------------------ Chatbot + RAG API ------------------
app.post("/api/chat", async (req, res) => {
  const { message, userId } = req.body;

  // 🌟 Greeting Handler
  const greetings = ["hi", "hello", "hey", "hlo", "good morning", "good evening", "good night"];
  if (greetings.some(g => message.toLowerCase().startsWith(g))) {
    return res.json({
      answer: "Hello! 👋 How can I help you today?"
    });
  }

  // 🌟 Now do RAG normally
  const rag = await getRAGAnswer(message);

  if (!rag.found) {
    const ticket = await Ticket.create({
      ticket_id: "T" + Date.now(),
      user_id: userId,
      question: message,
      category: "general",
      status: "open"
    });

    return res.json({
      answer: "I couldn't find an answer in our knowledge base. A support ticket has been generated.",
      ticket
    });
  }

  return res.json({ answer: rag.answer });
});


// ------------------ Ticket APIs ------------------
app.get("/api/tickets", async (req, res) => {
  const tickets = await Ticket.find({})
    .populate("assigned_employee", "name email role");

  res.json(tickets);
});

app.put("/api/tickets/:id/assign", async (req, res) => {
  const { employeeId } = req.body;

  try {
    const updated = await Ticket.findByIdAndUpdate(
      req.params.id,
      { assigned_employee: employeeId, status: "in_progress" },
      { new: true }
    ).populate("assigned_employee");   // populate name & email

    res.json(updated);
  } catch (err) {
    console.error("Assign Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});



// ------------------ Employee APIs ------------------
import User from "./models/user.js";

// GET all employees from users collection
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await User.find({ role: "employee" });
    res.json(employees);
  } catch (err) {
    console.error("Error fetching employees:", err);
    res.status(500).json({ message: "Server error" });
  }
});


app.use("/api/admin", adminRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
// ------------------ START SERVER ------------------
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
