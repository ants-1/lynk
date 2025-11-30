"use client"

import { motion } from "framer-motion"
import { testimonials } from "@/lib/mock-data"

export default function Testimonials() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      viewport={{ once: true, amount: 0.5 }}
      className="py-20 px-6 sm:px-10 lg:px-20"
    >
      <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>

      <div className="max-w-4xl mx-auto grid gap-8 sm:grid-cols-3">
        {testimonials.map((t) => (
          <div
            key={t.name}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4"
          >
            <p className="text-gray-700 text-sm">{t.message}</p>
            <div className="mt-auto">
              <p className="font-semibold">{t.name}</p>
              <p className="text-gray-500 text-sm">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
