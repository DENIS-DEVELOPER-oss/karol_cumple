"use client";

import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function MagicalCard() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = 0;
    a.play()
      .then(() => {
        let v = 0;
        const fade = setInterval(() => {
          v += 0.05;
          if (v >= 0.7) {
            v = 0.7;
            clearInterval(fade);
          }
          a.volume = v;
        }, 100);
      })
      .catch(() => {
        /* autoplay blocked: user can use the music button */
      });

    const burst = (origin: { x: number; y: number }) =>
      confetti({
        particleCount: 80,
        spread: 90,
        startVelocity: 35,
        scalar: 0.9,
        ticks: 200,
        origin,
        colors: ["#ffd56b", "#ff4d8d", "#fff", "#c896ff", "#4dd0ff"],
      });

    burst({ x: 0.5, y: 0.5 });
    setTimeout(() => burst({ x: 0.2, y: 0.4 }), 350);
    setTimeout(() => burst({ x: 0.8, y: 0.4 }), 700);

    const interval = setInterval(() => {
      burst({ x: Math.random(), y: Math.random() * 0.4 });
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  const toggleMute = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      a.play().catch(() => {});
      setMuted(false);
    } else {
      a.pause();
      setMuted(true);
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
      className="relative z-[50] flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-8 sm:px-6 sm:py-12 md:py-16"
    >
      <audio ref={audioRef} src="/musica.mp3" loop preload="auto" />

      <motion.h2
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="font-cursive text-shine animate-shine leading-none text-center px-2"
        style={{
          fontSize: "clamp(2rem, 8vw, 4.8rem)",
          backgroundImage:
            "linear-gradient(90deg, #ffd56b 0%, #fff5cc 25%, #ffd56b 50%, #ff8e8e 75%, #ffd56b 100%)",
          textShadow: "0 0 60px rgba(255,213,107,.4)",
        }}
      >
        Feliz Cumpleaños
      </motion.h2>

      <motion.h1
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.8, type: "spring", stiffness: 120 }}
        className="-mt-1 sm:-mt-2 mb-5 sm:mb-7 font-cursive text-shine animate-shine-slow text-center"
        style={{
          fontSize: "clamp(2.8rem, 13vw, 6.5rem)",
          backgroundImage:
            "linear-gradient(90deg, #ff8eb4, #fff, #ff8eb4)",
          textShadow: "0 0 50px rgba(255,142,180,.6)",
        }}
      >
        Karol
      </motion.h1>

      <motion.div
        initial={{ rotate: -8, scale: 0.6, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.2, type: "spring", stiffness: 80 }}
        className="relative shrink-0"
        style={{
          width: "min(60vw, 40vh, 310px)",
          height: "min(60vw, 40vh, 310px)",
          minWidth: "160px",
          minHeight: "160px",
        }}
      >
        <div className="relative h-full w-full gentle-float">
          <div className="photo-halo" />
          <div
            className="absolute -inset-6 rounded-full conic-frame blur-3xl opacity-60"
            style={{ animation: "spin 8s linear infinite reverse" }}
          />
          <div
            className="absolute inset-0 rounded-full conic-frame animate-rotate-frame"
            style={{
              boxShadow:
                "0 0 60px rgba(255,213,107,.6), 0 0 120px rgba(255,77,141,.4)",
            }}
          />
          <div className="absolute inset-[6px] overflow-hidden rounded-full bg-cosmos-deep z-[2]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/foto.jpg"
              alt="Karol"
              className="block h-full w-full object-cover"
            />
          </div>

          {/* Inner orbiting orbs */}
          <div className="orbit-ring">
            <span className="orb" />
          </div>
          <div className="orbit-ring" style={{ animationDuration: "14s" }}>
            <span className="orb pink" style={{ top: "auto", bottom: 0 }} />
          </div>

          {/* Outer counter-orbiting orbs */}
          <div className="orbit-ring reverse">
            <span className="orb violet" />
          </div>
          <div
            className="orbit-ring reverse"
            style={{ animationDuration: "30s" }}
          >
            <span className="orb cyan" style={{ top: "auto", bottom: 0 }} />
          </div>

          {/* Twinkling stars near photo */}
          <span
            className="twinkle-star"
            style={{ top: "-18px", right: "10%", fontSize: "22px" }}
          >
            ✦
          </span>
          <span
            className="twinkle-star"
            style={{
              bottom: "-10px",
              left: "-12px",
              fontSize: "16px",
              animationDelay: "0.8s",
            }}
          >
            ✧
          </span>
          <span
            className="twinkle-star"
            style={{
              top: "30%",
              right: "-22px",
              fontSize: "14px",
              animationDelay: "1.6s",
            }}
          >
            ✦
          </span>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 1.9 }}
        className="mt-4 sm:mt-6 max-w-[92vw] sm:max-w-[600px] md:max-w-[680px] text-center font-script font-medium text-[#f5e9ff] break-words"
        style={{
          fontSize: "clamp(0.95rem, 3.4vw, 1.35rem)",
          lineHeight: 1.7,
          textShadow: "0 0 18px rgba(138,61,240,.45)",
        }}
      >
        Mi amor, feliz cumpleaños <span className="text-glow-rose">❤️</span>
        <br />
        <br />
        Hoy quisiera estar a tu lado, abrazarte fuerte y verte sonreír de cerca.
        Aunque la distancia nos separe, quiero que sepas que no hay un solo día
        en que no piense en ti. Te extraño muchísimo, más de lo que puedo
        escribir aquí.
        <br />
        <br />
        Gracias por cada momento que me has regalado, por cada risa, cada
        conversación y cada detalle que me hace sentir afortunado de tenerte.
        Sin darme cuenta te has vuelto una de las personas más importantes de
        mi vida, y hoy, en tu día, solo quiero que te sientas tan especial como
        eres para mí.
        <br />
        <br />
        Que este nuevo año te traiga todo lo bonito que mereces. Yo seguiré
        aquí, amándote igual o más, sin importar la distancia. Feliz
        cumpleaños, mi vida 🎂💋
      </motion.p>

      <motion.button
        onClick={toggleMute}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 0.6 }}
        whileHover={{ scale: 1.1 }}
        title="Pausar/Reproducir música"
        className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-[200] flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-glow-gold/50 text-lg sm:text-xl text-glow-gold backdrop-blur-md"
        style={{
          background: "rgba(255,213,107,.15)",
          opacity: muted ? 0.5 : 1,
        }}
      >
        ♪
      </motion.button>
    </motion.section>
  );
}
