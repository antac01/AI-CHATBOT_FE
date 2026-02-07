import { Message } from "../types/chatBot"
import ChatBubble from "./ChatBubble"

type Props = {
  messages: Message[]
}

export default function MessageList({ messages }: Props) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map(msg => (
        <ChatBubble key={msg.id} message={msg} />
      ))}
    </div>
  )
}