"use client";
import { motion } from "framer-motion";

export default function AnimatedText({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <p className="text-balance text-2xl md:text-3xl text-white/80">
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block mr-2"
          initial={{ y: 12, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ delay: i * 0.04, type: "spring", stiffness: 100 }}
          viewport={{ once: true }}
        >
          {w}
        </motion.span>
      ))}
    </p>
  );
}
