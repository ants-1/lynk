"use client"

import { motion } from "framer-motion"
import { MessageCircle, MessageCircleMore } from "lucide-react";

export default function AnimatedCard() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={cardVariants}
      transition={{
        type: "spring",
        bounce: 0.4,
        duration: 0.8,
      }}
      className="w-72 h-96 rounded-2xl bg-white shadow-xl flex items-center justify-center text-9xl z-0"
    >
      <MessageCircle className="w-20 h-20 text-orange-500" />
      <MessageCircleMore className="w-20 h-20 text-orange-500 top-10 relative"/>
    </motion.div>
  )
}

const cardVariants = {
  hidden: {
    y: 300,
    rotate: 0,
    opacity: 0,
  },
  visible: {
    y: 0,
    rotate: -10,
    opacity: 1,
  },
}
