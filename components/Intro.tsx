"use client";

import { motion } from "framer-motion";

export default function Intro({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      onClick={onOpen}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.6 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center text-center cursor-pointer px-4 sm:px-6"
    >
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-6 sm:mb-10"
        style={{
          width: "min(40vw, 25vh, 180px)",
          height: "min(40vw, 25vh, 180px)",
          minWidth: "120px",
          minHeight: "120px",
        }}
      >
        <div
          className="absolute inset-0 rounded-full blur-2xl opacity-70"
          style={{
            background:
              "radial-gradient(circle, #ffd56b 0%, #ff4d8d 50%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.75, 0.3] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, #fff 0%, #ffd56b 30%, transparent 60%)",
          }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center z-10"
          style={{
            filter: "drop-shadow(0 0 25px #ffd56b)",
            fontSize: "clamp(56px, 14vw, 90px)",
          }}
        >
          {"\u{1F49D}"}
        </div>
      </motion.div>

      <h1
        className="font-cursive text-shine animate-shine px-2"
        style={{
          fontSize: "clamp(2rem, 8vw, 4.8rem)",
          backgroundImage:
            "linear-gradient(90deg, #ffd56b, #fff5cc, #ffd56b)",
          textShadow: "0 0 40px rgba(255,213,107,0.5)",
          marginBottom: "10px",
          lineHeight: 1.1,
        }}
      >
        Una sorpresa para ti...
      </h1>

      <p
        className="font-script text-white/90 tracking-wide"
        style={{ fontSize: "clamp(1.05rem, 3.6vw, 1.6rem)" }}
      >
        Karol {"✨"}
      </p>

      <p
        className="mt-7 sm:mt-9 text-glow-gold uppercase animate-blink-slow tracking-[4px]"
        style={{ fontSize: "clamp(0.7rem, 2.4vw, 0.9rem)" }}
      >
        Toca para abrir
      </p>
    </motion.div>
  );
}
