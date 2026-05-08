"use client";

import { useEffect } from "react";

export default function SparkleTrail() {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (Math.random() > 0.5) return;
      const sp = document.createElement("div");
      sp.className = "sparkle";
      sp.style.left = e.clientX + "px";
      sp.style.top = e.clientY + "px";
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 1200);
    };
    document.addEventListener("mousemove", handler);
    return () => document.removeEventListener("mousemove", handler);
  }, []);

  return null;
}
