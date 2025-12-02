"use client"

import { useState } from "react"
import ChatList from "@/components/ChatList"
import ChatScreen from "@/components/ChatScreen"
import Sidebar from "@/components/Sidebar"
import { chatData } from "@/lib/mock-data"

export default function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(null);

  return (
    <div className="flex ml-20">
      <Sidebar />
      <ChatList
        chats={chatData}
        onSelectChat={(chat: any) => setSelectedChat(chat)}
      />
      <ChatScreen
        chat={selectedChat}
      />
    </div>
  )
}
