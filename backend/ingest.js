// import fs from "fs";
// import path from "path";
// import dotenv from "dotenv";
// import OpenAI from "openai";

// dotenv.config();

// const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
// const EMBED_MODEL = process.env.EMBED_MODEL || "text-embedding-3-small";

// function chunkText(text, size = 700) {
//   const regex = new RegExp(`(.|[\r\n]){1,${size}}`, "g");
//   return text.match(regex) || [];
// }

// async function runIngest() {
//   const kbDir = "./knowledge";

//   if (!fs.existsSync(kbDir)) {
//     console.log("Create a 'knowledge' folder and put FAQ files inside it.");
//     process.exit(1);
//   }

//   const files = fs.readdirSync(kbDir);
//   const vectors = [];

//   for (const file of files) {
//     const content = fs.readFileSync(path.join(kbDir, file), "utf8");
//     const chunks = chunkText(content);

//     console.log(`📄 Processing ${file}: ${chunks.length} chunks`);

//     for (const chunk of chunks) {
//       const embedding = await client.embeddings.create({
//         model: EMBED_MODEL,
//         input: chunk
//       });

//       vectors.push({
//         file,
//         text: chunk,
//         embedding: embedding.data[0].embedding
//       });
//     }
//   }

//   fs.writeFileSync("vectors.json", JSON.stringify(vectors, null, 2));
//   console.log("✅ Knowledge base ingested successfully!");
// }

// runIngest();
// ingest.js
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const EMBED_MODEL = process.env.GEMINI_EMBED_MODEL || "text-embedding-004";

if (!GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY missing in .env");
  process.exit(1);
}

// Initialize Gemini
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const embedModel = genAI.getGenerativeModel({ model: EMBED_MODEL });

// Split long text into chunks
function chunkText(text, maxLength = 700) {
  const sentences = text.split(/(?<=[.?!])\s+/);
  let chunks = [];
  let current = "";

  for (const s of sentences) {
    if ((current + " " + s).length > maxLength) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += " " + s;
    }
  }

  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

async function runIngest() {
  const kbDir = path.join(process.cwd(), "knowledge");

  if (!fs.existsSync(kbDir)) {
    console.error("❌ Create 'knowledge' folder inside backend and add .txt files.");
    process.exit(1);
  }

  const files = fs.readdirSync(kbDir).filter(f => /\.(txt|md)$/i.test(f));
  const vectors = [];

  for (const file of files) {
    const content = fs.readFileSync(path.join(kbDir, file), "utf8");
    const chunks = chunkText(content);

    console.log(`📄 Processing ${file}: ${chunks.length} chunks`);

    for (const chunk of chunks) {
      try {
        const resp = await embedModel.embedContent(chunk);
        const embedding = resp.embedding.values;

        vectors.push({
          id: `${file}-${Math.random()}`,
          file,
          text: chunk,
          embedding
        });
      } catch (err) {
        console.error("❌ Error embedding chunk:", err.message);
        process.exit(1);
      }
    }
  }

  fs.writeFileSync("vectors.json", JSON.stringify(vectors, null, 2));
  console.log(`✅ Ingest Complete! Saved ${vectors.length} vectors.`);
}

runIngest();

