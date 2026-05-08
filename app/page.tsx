"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Intro from "@/components/Intro";
import MagicalCard from "@/components/MagicalCard";
import HeartsRain from "@/components/HeartsRain";
import SparkleTrail from "@/components/SparkleTrail";

const Galaxy = dynamic(() => import("@/components/Galaxy"), { ssr: false });

export default function Home() {
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <Galaxy intense={opened} />
      <div className="nebula pink" />
      <div className="nebula purple" />
      <div className="nebula gold" />

      {!opened && <Intro onOpen={() => setOpened(true)} />}
      {opened && <MagicalCard />}

      {opened && <HeartsRain />}
      {opened && <SparkleTrail />}
    </main>
  );
}
