import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { artifacts } from "@/data/artifacts";
import ArtifactViewer from "@/components/artifacts/ArtifactViewer";
import ArtifactMetadata from "@/components/artifacts/ArtifactMetadata";
import ArtifactDetails from "@/components/artifacts/ArtifactDetails";
import { ArrowLeft, Sparkles } from "lucide-react";

export function generateStaticParams() {
  return artifacts.map((artifact) => ({
    slug: artifact.slug,
  }));
}

export default async function ArtifactPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const artifact = artifacts.find((a) => a.slug === slug);

  if (!artifact) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4efe6] pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Back Navigation Bar with 44px hit target */}
      <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-2">
        <Link
          href={`/#period-${artifact.periodId}`}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-amber-400 hover:text-amber-200 transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>RETURN TO EXHIBITION TIMELINE</span>
        </Link>

        <span className="text-stone-500 font-mono text-[11px] sm:text-xs">
          CATALOG #{artifact.accessionNumber}
        </span>
      </div>

      {/* Header Banner */}
      <div className="max-w-4xl mb-8 sm:mb-12 space-y-2 sm:space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full border border-amber-500/40 bg-amber-950/20 text-amber-300 font-mono text-xs tracking-wider uppercase">
            {artifact.date}
          </span>
          <span className="text-stone-400 font-editorial text-xs sm:text-sm">
            {artifact.periodName}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-amber-100 tracking-wider">
          {artifact.name}
        </h1>

        {artifact.alternateName && (
          <p className="font-editorial text-base sm:text-xl text-amber-300/80 italic">
            {artifact.alternateName}
          </p>
        )}

        <p className="font-editorial text-sm sm:text-lg text-stone-300 leading-relaxed max-w-3xl">
          {artifact.description}
        </p>
      </div>

      {/* Main Two-Column Exhibition Stage (Stacks on mobile) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: Artwork Viewer & Accession Plaque */}
        <div className="lg:col-span-6 space-y-6">
          <ArtifactViewer artifact={artifact} />
          <ArtifactMetadata artifact={artifact} />
        </div>

        {/* Right: Progressive Disclosure Scholarly Notes */}
        <div className="lg:col-span-6 space-y-6">
          <ArtifactDetails artifact={artifact} />

          {/* Quick links to 3D or Compare */}
          <div className="p-4 sm:p-6 rounded-xl bg-[#0e0e12] border border-stone-800 space-y-3">
            <h4 className="font-display text-sm font-semibold text-amber-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Interactive Next Steps</span>
            </h4>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <Link
                href="/#compare"
                className="w-full sm:w-auto min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-full border border-stone-800 bg-stone-900 hover:border-amber-500/40 text-stone-300 hover:text-amber-200 text-xs font-mono tracking-wider uppercase transition-colors"
              >
                COMPARE IN MATRIX →
              </Link>
              <Link
                href="/#hero-3d"
                className="w-full sm:w-auto min-h-[44px] flex items-center justify-center px-4 py-2.5 rounded-full border border-amber-500/40 bg-amber-950/20 text-amber-300 hover:bg-amber-900/40 text-xs font-mono tracking-wider uppercase transition-colors"
              >
                EXPLORE 3D NATARAJA →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
