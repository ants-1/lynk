"use client"

interface ChatCardProps {
  name: string
  lastMessage: string
  time: string
  onClick: any;
}

interface ChatProps {
  chats: any;
  onSelectChat: any;
}

export const ChatCard = ({ name, lastMessage, time, onClick }: ChatCardProps) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between p-4 cursor-pointer hover:bg-orange-300 transition rounded-xl"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200" />

        <div>
          <p className="font-medium">{name}</p>
          <p className="text-sm text-gray-500 truncate max-w-40">
            {lastMessage}
          </p>
        </div>
      </div>

      <p className="text-xs text-gray-400">{time}</p>
    </div>
  )
}

export default function ChatList({ chats, onSelectChat }: ChatProps) {
  return (
    <div className="w-full max-w-xs lg:max-w-md shadow-md overflow-hidden bg-orange-100 min-h-screen">
      <div className="flex justify-between p-5">
        <h2 className="font-bold text-lg text-orange-600">Messages</h2>
      </div>

      <div className="px-3 space-y-2">
        {chats.map((chat: any, index: any) => (
          <ChatCard
            key={index}
            name={chat.name}
            lastMessage={chat.messages[chat.messages.length - 1]?.text}
            time="now"
            onClick={() => onSelectChat(chat)}
          />
        ))}
      </div>
    </div>
  )
}
