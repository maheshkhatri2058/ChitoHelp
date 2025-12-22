// backend/routes/adminKnowledgeRoutes.js
import express from "express";
import Knowledge from "../models/knowledge.js";
import { generateEmbedding } from "../rag.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

const router = express.Router();

/// adding knowledge
router.post("/", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const { question, answer } = req.body;
    if (!question || !answer)
      return res.status(400).json({ message: "Question & Answer required" });

    const text = `${question}\n${answer}`;
    const embedding = await generateEmbedding(text);

    const entry = await Knowledge.create({
      question,
      answer,
      embedding,
      source: "admin"
    });

    res.json({ message: "Knowledge added", entry });
  } catch (err) {
    console.log("Knowledge Add Error:", err);
    res.status(500).json({ message: "Server Error" });
  }
});

//fetching all the knowledge from db
router.get("/", requireAuth, requireRole("admin"), async (req, res) => {
  const all = await Knowledge.find().sort({ createdAt: -1 });
  res.json(all);
});

// UPDATE KNOWLEDGE intthe db
router.put("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  try {
    const { question, answer } = req.body;

    const text = `${question}\n${answer}`;
    const embedding = await generateEmbedding(text);

    const updated = await Knowledge.findByIdAndUpdate(
      req.params.id,
      { question, answer, embedding },
      { new: true }
    );

    res.json({ message: "Knowledge updated", updated });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

//DELETE KNOWLEDGde form the db
router.delete("/:id", requireAuth, requireRole("admin"), async (req, res) => {
  await Knowledge.findByIdAndDelete(req.params.id);
  res.json({ message: "Knowledge deleted" });
});

export default router;
