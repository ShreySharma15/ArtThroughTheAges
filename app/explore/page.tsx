"use client";

import React, { useState } from "react";
import Link from "next/link";
import { artifacts } from "@/data/artifacts";
import { periods } from "@/data/periods";
import { Search, Filter, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { soundSynth } from "@/lib/soundEffects";

export default function ExplorePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("all");

  const filteredArtifacts = artifacts.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.periodName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPeriod = selectedPeriod === "all" || a.periodId === selectedPeriod;

    return matchesSearch && matchesPeriod;
  });

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4efe6] pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-amber-300 text-xs font-mono tracking-widest uppercase">
          <Compass className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Curatorial Archive</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-100 tracking-wider">
          Masterpiece Gallery
        </h1>
        <p className="font-editorial text-sm sm:text-lg text-stone-300 max-w-2xl mx-auto">
          Browse the complete collection of 5,000 years of verified Indian antiquities, sculptures, and imperial paintings.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 bg-[#0e0e12] border border-stone-800 p-3 sm:p-4 rounded-xl">
        {/* Search Input with 44px min height */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-stone-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by artifact, material, or city…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full min-h-[44px] pl-10 pr-4 py-2.5 rounded-lg bg-stone-900 border border-stone-800 text-xs text-stone-200 focus:outline-none focus:ring-1 focus:ring-amber-400 font-mono"
          />
        </div>

        {/* Period Filter Dropdown with 44px min height */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-amber-400 shrink-0 hidden sm:block" />
          <select
            value={selectedPeriod}
            onChange={(e) => {
              soundSynth.playClick();
              setSelectedPeriod(e.target.value);
            }}
            className="w-full sm:w-auto min-h-[44px] bg-stone-900 border border-stone-800 text-xs font-mono text-amber-200 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-amber-400"
          >
            <option value="all">All Eras (5,000 Years)</option>
            {periods.map((p) => (
              <option key={p.id} value={p.id}>
                {p.era.split("–")[0].trim()} • {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredArtifacts.map((artifact) => {
          return (
            <div
              key={artifact.id}
              className="group relative bg-[#0d0d10] border border-stone-800 hover:border-amber-500/40 rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Thumbnail Container */}
              <div className="relative w-full aspect-[4/3] bg-gradient-to-b from-[#141418] to-[#0a0a0d] p-4 sm:p-6 flex items-center justify-center overflow-hidden">
                <img
                  src={artifact.image}
                  alt={artifact.name}
                  className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-xl"
                />
                {/* Authenticity Badge */}
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/85 border border-emerald-500/40 text-[9px] font-mono text-emerald-400 flex items-center gap-1 backdrop-blur-sm">
                  <ShieldCheck className="w-2.5 h-2.5" />
                  <span>AUTHENTIC</span>
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/80 border border-stone-800 text-[10px] font-mono text-amber-400">
                  {artifact.date}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block truncate">
                      {artifact.periodName}
                    </span>
                    {artifact.source && (
                      <span className="text-[9px] font-mono text-amber-400/70 truncate max-w-[130px]">
                        {artifact.source.license}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-stone-100 group-hover:text-amber-300 transition-colors">
                    {artifact.name}
                  </h3>
                  <p className="font-editorial text-xs sm:text-sm text-stone-400 line-clamp-2">
                    {artifact.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-900 flex items-center justify-between text-xs font-mono">
                  <span className="text-stone-500 text-[11px] truncate max-w-[140px] sm:max-w-[160px]">
                    {artifact.currentLocation.split(",")[0]}
                  </span>

                  <Link
                    href={`/artifact/${artifact.slug}`}
                    onClick={() => soundSynth.playClick()}
                    className="min-h-[40px] px-3 py-1.5 rounded text-amber-400 hover:text-amber-200 flex items-center gap-1 font-semibold group-hover:translate-x-0.5 transition-all focus:outline-none focus:ring-1 focus:ring-amber-400"
                  >
                    <span>DETAILS</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredArtifacts.length === 0 && (
        <div className="text-center py-20 font-mono text-stone-500 text-sm">
          No artifacts found matching your query.
        </div>
      )}
    </div>
  );
}
