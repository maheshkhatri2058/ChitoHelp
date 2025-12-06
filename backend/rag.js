import fs from "fs";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

// Gemini Embeddings Setup:
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const EMBED_MODEL = process.env.GEMINI_EMBED_MODEL || "text-embedding-004";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const embedModel = genAI.getGenerativeModel({ model: EMBED_MODEL });

//Groq Chat Setup:
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const CHAT_MODEL = process.env.GROQ_CHAT_MODEL || "llama-3.1-8b-instant";

//RAG Settings:
const TOP_K = Number(process.env.TOP_K || 5);
// LOWER threshold for reliable matches
const THRESHOLD = Number(process.env.RAG_THRESHOLD || 0.15);

// Load vector store
const vectors = JSON.parse(fs.readFileSync("vectors.json", "utf8"));

// Cosine similarity
function cosineSim(a, b) {
  let dot = 0, na = 0, nb = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }

  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

export async function getRAGAnswer(question) {
  console.log("\n=============================");
  console.log("USER QUESTION:", question);

  // 1️⃣ Embed query
  const resp = await embedModel.embedContent(question);

  // FIX: extract correct embedding shape
  const queryVec =
    resp?.embedding?.values ||
    resp?.embedding ||
    resp?.values ||
    resp?.data?.[0]?.embedding?.values ||
    resp?.data?.[0]?.embedding;

  if (!queryVec) {
    console.log("❌ No queryVec — embedding extraction failed!");
    return { found: false };
  }

  console.log("Query vector size:", queryVec.length);

  // 2️⃣ Score chunks
  const scored = vectors
    .map(v => ({
      ...v,
      score: cosineSim(queryVec, v.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K);

  console.log("Top similarity scores:");
  scored.forEach((s, idx) => console.log(`Chunk ${idx + 1}: ${s.score}`));

  const best = scored[0];
  console.log("BEST SCORE:", best.score);

  // 3️⃣ If similarity too low → no answer
  if (best.score < THRESHOLD) {
    console.log("❌ Score below threshold → using Ticket");
    return { found: false };
  }

  // 4️⃣ Build context for Groq LLM
  const context = scored
    .map((s, i) => `Source ${i + 1}:\n${s.text}`)
    .join("\n\n---\n\n");

  const prompt = `
Use ONLY the following context to answer the user's question.
If answer is not in context, say "Information not available in knowledge base."

CONTEXT:
${context}

QUESTION:
${question}
`;

  // 5️⃣ Groq Chat LLM
  const completion = await groq.chat.completions.create({
    model: CHAT_MODEL,
    messages: [
      { role: "system", content: "You answer ONLY using the given context." },
      { role: "user", content: prompt }
    ],
    max_tokens: 300
  });

  const answer = completion.choices[0].message.content;

  console.log("ANSWER:", answer);

  return {
    found: true,
    answer
  };
}
