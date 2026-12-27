import express from "express";
import type { Request, Response } from "express";
import dotenv from "dotenv";
import { getGroqChat } from "./service/groq";

dotenv.config();
const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello, World!");
});

app.post("/api/chat", async (req: Request, res: Response) => {
  const { prompt } = req.body;

  const ai_res = await getGroqChat(prompt);

  res.json(ai_res.choices[0]?.message?.content);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
