"use client"

import { motion } from "framer-motion";
import { LinkIcon } from "./LinkIcon"
import { MessageCircle, Users, User, Activity } from "lucide-react"

export default function HighlightFeatures() {
  const features = [
    { name: "Real-Time Messaging", icon: MessageCircle },
    { name: "Group Chats", icon: Users },
    { name: "One-to-One Chats", icon: User },
    { name: "Online/Offline Status", icon: Activity },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.5 }}
      className="flex flex-col items-center justify-center pb-20 pt-48 lg:pt-0 px-6 sm:px-10 lg:px-20"
    >
      <div className="max-w-4xl w-full bg-white rounded-xl shadow-md p-8">
        <h3 className="mb-10 ml-6 text-3xl font-bold text-orange-600">Features</h3>
        <div className="max-w-4xl w-full grid grid-cols-2 sm:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.name}
              className="flex flex-col items-center text-center gap-3"
            >
              <div className="w-20 h-20 bg-orange-100 flex items-center justify-center rounded-xl">
                <LinkIcon icon={feature.icon} className="w-10 h-10 text-orange-600" />
              </div>
              <p className="text-sm font-medium">{feature.name}</p>
            </div>
          ))}
        </div>
      </div>

    </motion.div>
  )
}