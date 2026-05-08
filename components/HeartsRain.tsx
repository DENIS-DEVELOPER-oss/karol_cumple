"use client";

import { useEffect } from "react";

const COLORS = ["#ff4d8d", "#ff8eb4", "#ffd56b", "#ffffff", "#c896ff"];
const GLYPHS = ["♥", "✦", "♥", "✧", "♥"];

export default function HeartsRain() {
  useEffect(() => {
    const id = setInterval(() => {
      const h = document.createElement("div");
      h.className = "heart-float";
      h.style.color = COLORS[Math.floor(Math.random() * COLORS.length)];
      h.style.left = Math.random() * 100 + "vw";
      h.style.fontSize = Math.random() * 22 + 16 + "px";
      h.style.setProperty("--drift", Math.random() * 220 - 110 + "px");
      h.style.animationDuration = Math.random() * 4 + 6 + "s";
      h.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 11000);
    }, 320);

    return () => clearInterval(id);
  }, []);

  return null;
}
