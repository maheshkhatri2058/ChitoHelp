
import fs from "fs";
import dotenv from "dotenv";
import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Knowledge from "./models/knowledge.js";

dotenv.config();

// Gemini Embeddings Setup:
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const EMBED_MODEL = process.env.GEMINI_EMBED_MODEL || "text-embedding-004";
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const embedModel = genAI.getGenerativeModel({ model: EMBED_MODEL });

// Groq Chat Setup:
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const CHAT_MODEL = process.env.GROQ_CHAT_MODEL || "llama-3.1-8b-instant";

// RAG Settings:
const TOP_K = Number(process.env.TOP_K || 5);
const THRESHOLD = Number(process.env.RAG_THRESHOLD || 0.45);

// Load STATIC vectors (your file-based KB)
const staticVectors = JSON.parse(fs.readFileSync("vectors.json", "utf8"));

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

// Extract embedding helper
function extractEmbedding(resp) {
  return (
    resp?.embedding?.values ||
    resp?.embedding ||
    resp?.values ||
    resp?.data?.[0]?.embedding?.values ||
    resp?.data?.[0]?.embedding ||
    null
  );
}
// EXPORTABLE Embedding Function (for admin knowledge)
export async function generateEmbedding(text) {
  try {
    const resp = await embedModel.embedContent(text);

    const embedding =
      resp?.embedding?.values ||
      resp?.embedding ||
      resp?.values ||
      resp?.data?.[0]?.embedding?.values ||
      resp?.data?.[0]?.embedding;

    if (!embedding) {
      console.log("Failed to extract embedding");
      return [];
    }

    return embedding;

  } catch (err) {
    console.log("Embedding generation error:", err.message);
    return [];
  }
}


// MAIN RAG FUNCTION
export async function getRAGAnswer(question) {
  console.log("\n=============================");
  console.log("USER QUESTION:", question);

  //Generate embedding for query
  const resp = await embedModel.embedContent(question);
  const queryVec = extractEmbedding(resp);

  if (!queryVec) {
    console.log("queryVec failed to extract.");
    return { found: false };
  }

  //knowledge from MongoDB
  const dynamicKB = await Knowledge.find();
  const dynamicVectors = dynamicKB.map((doc) => ({
    id: doc._id.toString(),
    text: `${doc.question}\n${doc.answer}`,
    embedding: doc.embedding,
    source: "db"
  }));

  //STATIC vectors
  const staticPrepared = staticVectors.map(v => ({
    ...v,
    source: "static"
  }));

  // Merge BOTH sources
  const merged = [...staticPrepared, ...dynamicVectors];

  console.log(`Merged total chunks: ${merged.length}`);

  // Score both static and db chunks
  const scored = merged
    .map(v => ({
      ...v,
      score: cosineSim(queryVec, v.embedding),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_K);

  console.log("Top similarity scores:");
  scored.forEach((s, idx) =>
    console.log(`Chunk ${idx + 1} (${s.source}): ${s.score}`)
  );

  const best = scored[0];
  console.log("BEST SCORE:", best.score);

  //If below threshold → failed RAG → create ticket
  if (best.score < THRESHOLD) {
    console.log("Score below threshold → Ticket Required");
    return { found: false };
  }

  // Build context for Groq
  const context = scored
    .map((s, i) => `Source ${i + 1} (${s.source}):\n${s.text}`)
    .join("\n\n---\n\n");

  const prompt = `
Use ONLY the following context to answer the user's question.
If the answer is NOT inside the context, reply with:
"Information not available in knowledge base."

CONTEXT:
${context}

QUESTION:
${question}
`;

  // Groq LLM response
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
  answer,
  score: best.score
};

}

