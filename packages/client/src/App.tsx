import { useRef, useState } from "react";
import ChatMessage from "./components/ChatMessage";
import PromptInput from "./components/PromptInput";
import axios from "axios";
import { Bot } from "lucide-react";

export interface Message {
  content: string;
  role: "user" | "bot";
}

interface PromptResponse {
  message: string;
}

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

function App() {
  const conversationId = useRef<string>(crypto.randomUUID());
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState("");

  const onFormSubmit = async (prompt: string) => {
    try {
      setError("");
      setMessages((prevMessages) => [
        ...prevMessages,
        { content: prompt, role: "user" },
      ]);

      setIsThinking(true);

      const { data } = await axios.post<PromptResponse>(
        `${BASE_URL}/api/chat`,
        {
          prompt,
          conversationId: conversationId.current,
        },
      );

      setMessages((prevMessages) => [
        ...prevMessages,
        { content: data.message, role: "bot" },
      ]);
    } catch (error) {
      console.error(error);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <>
      <div className="flex flex-col h-screen w-1/2 mx-auto p-4">
        <nav className="flex items-end">
          <Bot color="#e7000b" size={25} />
          <span className="ml-1 text-orange-700 font-medium">AshChat</span>
        </nav>
        <ChatMessage
          messages={messages}
          isThinking={isThinking}
          error={error}
        />
        <PromptInput onSubmit={onFormSubmit} />
      </div>
    </>
  );
}

export default App;
