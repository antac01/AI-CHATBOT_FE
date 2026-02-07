import { Message } from "../types/chatBot"

type Props = {
  message: Message
}

export default function ChatBubble({ message }: Props) {
  const isUser = message.role === "user"

  return (
    <div
      className={`max-w-xl px-4 py-2 rounded-lg ${
        isUser
          ? "bg-blue-600 ml-auto"
          : "bg-zinc-800 mr-auto"
      }`}
    >
      {message.content}
    </div>
  )
}
