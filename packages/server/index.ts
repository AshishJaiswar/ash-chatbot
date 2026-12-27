import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import z from "zod";
import { conversationRepository } from "./repositories/conversation.repository";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(3, "Prompt must be at least 3 characters long")
    .max(1000, "Prompt is too long. (max 1000 characters)"),
  conversationId: z.uuid().optional(),
});

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    const parseResult = chatSchema.safeParse(req.body);
    if (!parseResult.success) {
      res.status(400).json({ error: parseResult.error.format() });
      return;
    }

    const { prompt, conversationId } = req.body;

    const ai_res = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      previous_interaction_id:
        conversationRepository.getLastResponseId(conversationId),
    });

    conversationId &&
      conversationRepository.setLastResponseId(
        conversationId,
        ai_res.continuation_ids?.[0],
      );

    res.json(ai_res.output_text);
  } catch (error) {
    res
      .status(500)
      .json({ error: "An error occurred while processing the request." });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
