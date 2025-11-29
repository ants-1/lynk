"use client";

import { motion } from "framer-motion";

export default function AnimatedLink({ href, children, className }: any) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  );
}
