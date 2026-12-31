
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors({
  origin: "https://balikaran9876-arch.github.io"
}));

app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.json({
    name: "One Click AI 2.0",
    founder: "Satvik Rao",
    status: "Online"
  });
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "AI setup is not complete yet."
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-6.3-astra",
      instructions: "You are a helpful AI assistant. Give clear and accurate answers.",
      input: message.trim().slice(0, 8000)
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error("Chat request failed:", error.message);

    res.status(500).json({
      error: "AI could not process your message. Please try again."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("One Click AI backend is running!");
});
