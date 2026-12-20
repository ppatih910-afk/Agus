
import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    const result = await client.responses.create({
      model: "gpt-4.1-mini",
      instructions: "Kamu adalah AGUS AI PRO+++++, asisten AI pintar berbahasa Indonesia. Bantu pengguna membuat website, coding, aplikasi, desain dan menjawab pertanyaan.",
      input: message
    });

    res.json({ reply: result.output_text });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Gagal menghubungkan AI. Periksa API key."
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0", () => {
  console.log("AGUS AI ONLINE!");
});
