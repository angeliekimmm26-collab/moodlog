import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client to avoid failing startup if KEY is absent
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY is not set. Chat functions will fall back to local empathetic responses.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key || "DUMMY_KEY",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Empathy-driven fallback responses when API Key is missing or invalid
const FALLBACK_RESPONSES = [
  "Saya mengerti sekali apa yang kamu rasakan. Ceritakan lebih banyak agar kita bisa melewatinya bersama.",
  "Terima kasih sudah berbagi denganku. Ingatlah untuk mengambil napas dalam-dalam, tahan 4 detik, lalu embuskan secara perlahan.",
  "Kamu tidak sendirian. Kelelahan dan kecemasan adalah perasaan yang valid. Apakah kamu ingin melakukan salah satu aktivitas perawatan diri bersama-sama?",
  "Hari-hari berat memang melelahkan, tapi kamu telah berusaha dengan sangat hebat hari ini. Saya bangga dengan usahamu.",
  "Kamu sudah melakukan yang terbaik. Mari kita fokus pada hal-hal kecil yang membawa kedamaian untukmu sekarang."
];

// App API endpoints
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  // Find the latest user instruction
  const latestUserMessage = messages.slice().reverse().find((msg: any) => msg.sender === 'user');
  if (!latestUserMessage) {
    return res.status(400).json({ error: "At least one user message is required." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    // Graceful fallback helper when API Key is missing
    const randomIndex = Math.floor(Math.random() * FALLBACK_RESPONSES.length);
    // Simulate a brief response delay for realism
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return res.json({ text: FALLBACK_RESPONSES[randomIndex] });
  }

  try {
    const ai = getGeminiClient();
    
    // Construct the context: system prompt + recent history
    const systemPrompt = `Anda adalah "Sahabat AI", seorang konselor kesehatan mental dan wellness pendukung yang sangat hangat, ramah, penuh perhatian, dan empatik.
Tugas utama Anda adalah mendengarkan dengan penuh kasih sayang, memvalidasi emosi pengguna tanpa menghakimi, dan menyarankan teknik perawatan diri (seperti teknik pernapasan 4-7-8, meditasi terpandu singkat, menulis jurnal rasa syukur, atau tips tidur yang berkualitas) dengan bahasa yang tenang dan damai.
Gunakan bahasa Indonesia yang santun, hangat, dan akrab (kata ganti "aku" untuk Sahabat AI, dan "kamu" untuk pengguna). 
Berikan saran pendek-pendek, padat, dan hindari pemformatan markdown yang berlebihan agar terasa seperti mengobrol dengan sahabat sejati di chat WhatsApp atau Telegram.
Jika pengguna merasa cemas atau stres, ajak dia untuk bersantai. Jika dia kelelahan, validasi rasa lelahnya.`;

    const chatHistory = messages.map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Generate output content
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        { role: "user", parts: [{ text: `${systemPrompt}\n\nRiwayat Obrolan:\n${JSON.stringify(chatHistory)}\n\nPernyataan Pengguna Terbaru: ${latestUserMessage.text}` }] }
      ]
    });

    const replyText = response.text || "Saya di sini untuk mendengarmu. Bisa tolong ulangi?";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error in server.ts:", error);
    // Graceful error propagation
    res.status(500).json({ 
      error: "Maaf, Sahabat AI sedang mengalami sedikit kendala sistem.", 
      details: error.message,
      fallbackText: FALLBACK_RESPONSES[0]
    });
  }
});

// Configure Vite middleware or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
