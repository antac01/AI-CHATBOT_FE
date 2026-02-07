import { useState } from "react"
import { Message } from "./types/chatBot"
import { streamChat } from "./services/chatBotApi"
import ChatInput from "./components/ChatInput"
import MessageList from "./components/MessageList"

function App() {
  const [messages, setMessages] = useState<Message[]>([])

  const sendMessage = async (text: string) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    }

    const botMsg: Message = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: "",
    }

    setMessages(prev => [...prev, userMsg, botMsg])

    await streamChat(text, chunk => {
      setMessages(prev =>
        prev.map(m =>
          m.id === botMsg.id
            ? { ...m, content: m.content + chunk }
            : m
        )
      )
    })
  }

  return (
    <div className="h-screen bg-zinc-900 text-white flex flex-col">
      <MessageList messages={messages} />
      <ChatInput onSend={sendMessage} />
    </div>
  )
}

export default App
