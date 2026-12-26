import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

function App() {
  const [message, setMessages] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/hello");
      const data = await response.json();
      setMessages(data.message);
    };

    fetchData();
  }, []);

  return <Button>Click me</Button>;
}

export default App;
