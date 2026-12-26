import { useEffect, useState } from "react"

function App() {
  const [message, setMessages] = useState<string>("")

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch("/api/hello")
      const data = await response.json()
      setMessages(data.message)
    }
    
    fetchData();
  }, [])

  return (
    <p>{message}</p>
  )
}

export default App
