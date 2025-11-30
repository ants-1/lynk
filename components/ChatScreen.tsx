"use client"

import { ArrowUp } from "lucide-react"
import { useState, useEffect } from "react"
import { Message } from "@/types/Message"
import { Chat } from "@/types/Chat"

export default function ChatScreen({ chat }: { chat?: Chat | null }) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState<string>("")

  useEffect(() => {
    if (chat) {
      setMessages(chat.messages)
    }
  }, [chat])

  const handleSend = () => {
    if (!input.trim() || !chat) return

    const newMsg: Message = { id: Date.now(), text: input, sender: "me" }
    setMessages(prev => [...prev, newMsg])
    setInput("")
  }

  if (!chat) {
    return (
      <div className="flex flex-1 items-center justify-center text-gray-500 bg-white">
        Select a chat to start messaging
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-white w-full">
      <div className="flex items-center gap-3 p-4 shadow-md bg-orange-300">
        <div className="w-10 h-10 rounded-full bg-gray-200" />
        <p className="font-semibold">{chat.name}</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.sender === "me" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-xl max-w-xs text-sm ${
                msg.sender === "me"
                  ? "bg-orange-500 text-white rounded-br-none"
                  : "bg-gray-200 text-gray-800 rounded-bl-none"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 shadow-md flex items-center gap-3 bg-orange-300">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 border border-orange-700 rounded-xl px-4 py-2 bg-white text-sm"
        />

        <button
          onClick={handleSend}
          className="text-white w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center hover:cursor-pointer hover:bg-orange-500 hover:border-orange-500 duration-300"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}
