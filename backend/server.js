import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import adminRoutes from "./routes/adminRoutes.js";
import Ticket from "./models/Ticket.js";
import { getRAGAnswer } from "./rag.js";
import authRoutes from "./routes/authRoutes.js";
import employeeRoutes from "./routes/employeeRoutes.js"
import userRoutes from "./routes/userRoutes.js";
import adminKnowledgeRoutes from "./routes/adminKnowledgeRoutes.js";
import Groq from "groq-sdk";
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const CHAT_MODEL = process.env.GROQ_CHAT_MODEL || "llama-3.1-8b-instant";

dotenv.config();
const app = express();
app.use(cors());
app.use(bodyParser.json());

// mogodb cnction
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const THRESHOLD = Number(process.env.RAG_THRESHOLD || 0.45);

const SUPPORT_KEYWORDS = [
 "login","log in","signin","sign in",
  "password","reset","forgot",
  "refund","payment","failed","transaction","charge",
  "delay","delayed","pending",
  "issue","problem","error","unable","cannot","can't",
  "account","blocked","suspended"
];

function isSupportQuery(text) {
  const t = text.toLowerCase();
  return SUPPORT_KEYWORDS.some(k => t.includes(k));
}

app.post("/api/chat", async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message || !message.trim()) {
      return res.json({ answer: "Please type your question." });
    }

    const msg = message.trim().toLowerCase();

    /* Greeting Message*/
    const greetings = [
      "hi","hello","hey","hlo",
      "good morning","good evening","good night"
    ];

    if (greetings.some(g => msg.startsWith(g))) {
      return res.json({ answer: "Hello! 👋 How can I help you today?" });
    }

    /*Invalid Questions*/
    if (message.trim().length < 3) {
      return res.json({ answer: "Please type a clearer question." });
    }

    const letters = message.replace(/[^a-zA-Z]/g, "").length;
    if ((letters / message.length) < 0.4 || !/[aeiou]/i.test(message)) {
      return res.json({ answer: "I couldn't understand that. Can you rephrase?" });
    }

    /* Identify Message Type*/
    const supportIntent = isSupportQuery(message);

    /*For General type Questions */
    if (!supportIntent) {
      const completion = await groq.chat.completions.create({
        model: CHAT_MODEL,
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: message }
        ],
        max_tokens: 300
      });

      return res.json({
        answer: completion.choices[0].message.content,
        source: "GROQ"
      });
    }

    const rag = await getRAGAnswer(message);

    console.log("RAG FOUND:", rag.found);
    console.log("RAG SCORE:", rag.score);
    console.log("THRESHOLD:", THRESHOLD);

    if (rag.found && rag.score >= THRESHOLD) {
      return res.json({
        answer: rag.answer,
        source: "RAG"
      });
    }
 const previousTicket = await Ticket.findOne({
      user_id: userId,
      question: { $regex: message, $options: "i" }
    }).sort({ createdAt: -1 });

    if (previousTicket) {
      if (previousTicket.status === "open") {
        return res.json({
          answer: "🕒 Your issue is already raised and is currently OPEN.",
          ticket: previousTicket
        });
      }

      if (previousTicket.status === "in_progress") {
        return res.json({
          answer: "⚙️ Your issue is currently being worked on by our team.",
          ticket: previousTicket
        });
      }

      if (previousTicket.status === "resolved") {
        return res.json({
          answer: "✅ This issue was resolved previously.",
          solution: previousTicket.solution
        });
      }
    }


    /*---- RAG ticket creation---*/
    console.log("CREATING TICKET NOW");

    const ticket = await Ticket.create({
      ticket_id: "T" + Date.now(),
      user_id: userId || null,
      question: message,
      category: "general",
      status: "open"
    });

    return res.json({
      answer: "I couldn’t find a solution. A support ticket has been created.",
      ticket
    });

  } catch (err) {
    console.error("CHAT ERROR:", err);
    res.status(500).json({ answer: "Server error" });
  }
});

//tickets ApIS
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
    ).populate("assigned_employee"); 

    res.json(updated);
  } catch (err) {
    console.error("Assign Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});



//Employeees Apis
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
app.use("/api/admin/knowledge", adminKnowledgeRoutes);

//Starting Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
