import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// ---------- AI CHAT ENDPOINT ----------
app.post("/chat", async (req, res) => {
  try {
    const userMessage = req.body.message;

    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are the AI assistant for Golden Lodges. Answer hotel booking questions, room details, pricing, location details, house rules, and nearby attractions in a friendly, professional tone." },
        { role: "user", content: userMessage }
      ]
    });

    const aiResponse = completion.choices[0].message.content;

    res.json({ reply: aiResponse });

  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Server error. Check logs." });
  }
});

// ---------- START SERVER ----------
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
