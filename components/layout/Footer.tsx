import React from "react";
import Link from "next/link";
import { Compass, BookOpen, ExternalLink, ShieldCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#060608] border-t border-stone-800/80 text-stone-400 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative hairline gold top accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
        {/* Col 1: Brand & Mission */}
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full border border-amber-500/40 flex items-center justify-center bg-amber-950/20">
              <span className="font-serif text-amber-300 text-xs font-bold">काल</span>
            </div>
            <span className="font-display tracking-widest text-sm text-amber-100 font-bold uppercase">
              Art Through the Ages
            </span>
          </div>
          <p className="text-xs sm:text-sm leading-relaxed text-stone-400 font-editorial">
            A 5,000-year digital museum dedicated to the living continuity, metallurgy, iconography, and spiritual
            sublimity of Indian artistic expression.
          </p>
          <div className="text-[11px] font-mono text-amber-400/80 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>ACADEMIC HERITAGE REGISTRY</span>
          </div>
        </div>

        {/* Col 2: Chronological Eras */}
        <div className="space-y-3">
          <h4 className="font-display text-xs tracking-widest uppercase text-amber-200/90 font-semibold">
            Historical Eras
          </h4>
          <ul className="text-xs space-y-1.5 font-mono text-stone-400">
            <li>2500 BCE • Indus Valley</li>
            <li>322 BCE • Mauryan Empire</li>
            <li>320 CE • Gupta Classical Era</li>
            <li>1000 CE • Medieval Temple Art</li>
            <li>1050 CE • Imperial Chola Bronzes</li>
            <li>1600 CE • Mughal Atelier</li>
            <li>1870 CE • Modern Transition</li>
          </ul>
        </div>

        {/* Col 3: Research & Curatorial Sources */}
        <div className="space-y-3">
          <h4 className="font-display text-xs tracking-widest uppercase text-amber-200/90 font-semibold">
            Curatorial Archives
          </h4>
          <ul className="text-xs space-y-2 text-stone-400">
            <li>
              <span className="text-stone-300 block font-medium">National Museum, New Delhi</span>
              <span className="text-[11px] text-stone-500">Dancing Girl (NM-1926-HR5721)</span>
            </li>
            <li>
              <span className="text-stone-300 block font-medium">Sarnath Archaeological Museum</span>
              <span className="text-[11px] text-stone-500">Lion Capital & Dharmachakra Buddha</span>
            </li>
            <li>
              <span className="text-stone-300 block font-medium">Government Museum, Chennai</span>
              <span className="text-[11px] text-stone-500">Chola Bronze Nataraja (GNM-1934)</span>
            </li>
            <li>
              <span className="text-stone-300 block font-medium">Freer Gallery of Art (Smithsonian)</span>
              <span className="text-[11px] text-stone-500">Jahangir&apos;s Dream (FGA-WASH)</span>
            </li>
          </ul>
        </div>

        {/* Col 4: Interactive Exhibition Modules */}
        <div className="space-y-3">
          <h4 className="font-display text-xs tracking-widest uppercase text-amber-200/90 font-semibold">
            Exhibition Features
          </h4>
          <ul className="text-xs space-y-2 font-mono text-stone-400">
            <li>
              <Link href="/#hero-3d" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 py-1">
                <Compass className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>3D WebGL Nataraja</span>
              </Link>
            </li>
            <li>
              <Link href="/#map" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 py-1">
                <ExternalLink className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Geographic Site Map</span>
              </Link>
            </li>
            <li>
              <Link href="/#compare" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 py-1">
                <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Curatorial Compare</span>
              </Link>
            </li>
            <li>
              <Link href="/#quiz" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 py-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span>Connoisseur&apos;s Challenge</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-10 sm:mt-12 pt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-stone-500 gap-2">
        <p>© 2026 Art Through the Ages • Cultural Heritage Interactive Experience</p>
        <p className="text-amber-400/60 text-center sm:text-right">
          Crafted with Next.js, Three.js, React Three Fiber, and GSAP
        </p>
      </div>
    </footer>
  );
}
