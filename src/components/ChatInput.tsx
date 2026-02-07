import { useState } from "react"

type Props = {
  onSend: (text: string) => void
}

export default function ChatInput({ onSend }: Props) {
  const [text, setText] = useState("")

  const handleSend = () => {
    if (!text.trim()) return
    onSend(text)
    setText("")
  }

  return (
    <div className="p-4 border-t border-zinc-700 flex gap-2">
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        onKeyDown={e => e.key === "Enter" && handleSend()}
        className="flex-1 bg-zinc-800 rounded px-4 py-2 outline-none"
        placeholder="Mesaj yaz..."
      />
      <button
        onClick={handleSend}
        className="bg-blue-600 px-4 py-2 rounded"
      >
        Gönder
      </button>
    </div>
  )
}
