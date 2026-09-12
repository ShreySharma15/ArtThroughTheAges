"use client";

import React from "react";
import Hero from "@/components/hero/Hero";
import Timeline from "@/components/timeline/Timeline";
import NatarajaScene from "@/components/three/NatarajaScene";
import IndiaMap from "@/components/map/IndiaMap";
import CompareMode from "@/components/compare/CompareMode";
import Quiz from "@/components/quiz/Quiz";
import JourneyComplete from "@/components/hero/JourneyComplete";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* 1. Master Cinematic Hero */}
      <Hero />

      {/* 2. Chronological Timeline & Period Showcases */}
      <Timeline />

      {/* 3. Hero 3D WebGL Interactive Nataraja Experience */}
      <NatarajaScene />

      {/* 4. Geographic Sacred Map & River Basins */}
      <IndiaMap />

      {/* 5. Curatorial Cross-Millennial Compare Mode */}
      <CompareMode />

      {/* 6. Knowledge Certification Quiz */}
      <Quiz />

      {/* 7. Journey Complete Finale */}
      <JourneyComplete />
    </div>
  );
}
