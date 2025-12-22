import mongoose from "mongoose";

const knowledgeSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    embedding: { type: [Number], required: true },
    source: { type: String, default: "admin" } 
  },
  { timestamps: true }
);

export default mongoose.model("Knowledge", knowledgeSchema);
