import ChatMessage from "./components/ChatMessage";
import PromptInput from "./components/PromptInput";

function App() {
  return (
    <div className="flex flex-col h-screen w-1/2 mx-auto p-4">
      <ChatMessage id="1" text="Hello, world!" />
      <PromptInput onSubmit={(input) => console.log("User input:", input)} />
    </div>
  );
}

export default App;
