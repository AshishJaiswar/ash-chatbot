import type { Request, Response } from "express";
import z from "zod";
import { chatService } from "../services/chat.service";

const chatSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(3, "Prompt must be at least 3 characters long")
    .max(1000, "Prompt is too long. (max 1000 characters)"),
  conversationId: z.uuid().optional(),
});

export const chatController = {
  sendMessage: async (req: Request, res: Response) => {
    try {
      const parseResult = chatSchema.safeParse(req.body);
      if (!parseResult.success) {
        res.status(400).json({ error: parseResult.error.format() });
        return;
      }

      const { prompt, conversationId } = req.body;

      const response = await chatService.sendMessage(prompt, conversationId);

      res.json({ message: response.message });
    } catch (error) {
      res
        .status(500)
        .json({ error: "An error occurred while processing the request." });
    }
  },
};
