import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

const converstions = new Map<string, string | undefined>();

app.post("/api/chat", async (req: Request, res: Response) => {
  const { prompt, conversationId } = req.body;

  const ai_res = await ai.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: prompt,
    previous_interaction_id: converstions.get(conversationId),
  });

  conversationId &&
    converstions.set(conversationId, ai_res.continuation_ids?.[0]);

  res.json(ai_res.output_text);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
