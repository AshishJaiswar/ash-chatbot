import { useRef, useState } from "react";
import ChatMessage from "./components/ChatMessage";
import PromptInput from "./components/PromptInput";
import axios from "axios";

export interface Message {
  content: string;
  role: "user" | "bot";
}

interface PromptResponse {
  message: string;
}

function App() {
  const conversationId = useRef<string>(crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([]);

  const onFormSubmit = async (input: string) => {
    console.log(input);
    setMessages((prevMessages) => [
      ...prevMessages,
      { content: input, role: "user" },
    ]);

    const { data } = await axios.post<PromptResponse>("/api/chat", {
      prompt: input,
      conversationId: conversationId.current,
    });

    setMessages((prevMessages) => [
      ...prevMessages,
      { content: data.message, role: "bot" },
    ]);
  };

  return (
    <div className="flex flex-col h-screen w-1/2 mx-auto p-4">
      <ChatMessage messages={messages} />
      <PromptInput onSubmit={onFormSubmit} />
    </div>
  );
}

export default App;
