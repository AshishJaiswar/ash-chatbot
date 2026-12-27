import { GoogleGenAI } from "@google/genai";
import { conversationRepository } from "../repositories/conversation.repository";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface ChatResponse {
  id: string;
  message: string | undefined;
}

export const chatService = {
  sendMessage: async (
    prompt: string,
    conversationId: string,
  ): Promise<ChatResponse> => {
    const response = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      previous_interaction_id:
        conversationRepository.getLastResponseId(conversationId),
    });

    conversationId &&
      conversationRepository.setLastResponseId(
        conversationId,
        response.continuation_ids?.[0],
      );

    return {
      id: response.id,
      message: response.output_text,
    };
  },
};
