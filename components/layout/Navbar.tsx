"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Sparkles, Scale, BookOpen, Menu, X, Landmark } from "lucide-react";
import AudioController from "./AudioController";
import { soundSynth } from "@/lib/soundEffects";

interface NavbarProps {
  currentPeriodName?: string;
  currentYearLabel?: string;
}

export default function Navbar({ currentPeriodName, currentYearLabel }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on Esc key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = () => {
    soundSynth.playClick();
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Timeline", href: "/#timeline", icon: Compass },
    { label: "3D Nataraja", href: "/#hero-3d", icon: Sparkles },
    { label: "India Map", href: "/#map", icon: Landmark },
    { label: "Compare", href: "/#compare", icon: Scale },
    { label: "Quiz", href: "/#quiz", icon: BookOpen },
    { label: "Archive", href: "/explore", icon: Compass },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#08080a]/95 backdrop-blur-md border-b border-amber-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.8)] py-2.5 sm:py-3"
            : "bg-gradient-to-b from-[#08080a]/95 via-[#08080a]/80 to-transparent py-3 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Brand & Emblem */}
          <Link
            href="/"
            onClick={handleNavClick}
            className="group flex items-center gap-2 sm:gap-3 focus:outline-none focus:ring-1 focus:ring-amber-400 rounded shrink"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-amber-500/40 flex items-center justify-center bg-amber-950/20 group-hover:border-amber-400 group-hover:scale-105 transition-all shrink-0">
              <span className="font-serif text-amber-300 text-xs sm:text-sm font-bold">काल</span>
            </div>
            <div className="min-w-0">
              <span className="font-display tracking-[0.12em] sm:tracking-[0.2em] text-[11px] sm:text-sm font-semibold text-amber-100/95 group-hover:text-amber-300 transition-colors uppercase block truncate">
                Art Through the Ages
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-widest text-stone-400 font-mono hidden xs:block truncate">
                5,000 YEARS OF INDIAN ART
              </span>
            </div>
          </Link>

          {/* Active Era Indicator (Shown when scrolling through timeline on large screens) */}
          {currentPeriodName && (
            <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full border border-amber-500/30 bg-amber-950/20 text-xs shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
              <span className="font-mono text-amber-400 text-[11px] font-semibold">{currentYearLabel}</span>
              <span className="text-stone-500">•</span>
              <span className="font-serif text-stone-300 text-xs tracking-wider">{currentPeriodName}</span>
            </div>
          )}

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-5 lg:gap-6 shrink-0" aria-label="Main Navigation">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={handleNavClick}
                  className={`text-xs tracking-widest uppercase font-medium flex items-center gap-1.5 py-1 transition-all ${
                    isActive
                      ? "text-amber-300 border-b border-amber-400"
                      : "text-stone-300 hover:text-amber-200"
                  }`}
                >
                  <Icon className="w-3 h-3 text-amber-400/70" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Section: Audio & Mobile Menu Button */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <AudioController />

            {/* Mobile Menu Toggle with 44px hit target */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden w-11 h-11 min-w-[44px] min-h-[44px] flex items-center justify-center rounded border border-stone-800 bg-stone-900/80 text-stone-300 hover:text-amber-300 hover:border-stone-700 transition-colors focus:outline-none focus:ring-1 focus:ring-amber-400"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0a0a0d]/98 border-b border-amber-500/20 px-4 py-5 transition-all shadow-2xl animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={handleNavClick}
                    className={`min-h-[44px] px-3 py-2.5 rounded-lg text-xs tracking-widest uppercase font-mono flex items-center gap-3 transition-colors ${
                      isActive
                        ? "bg-amber-950/40 text-amber-300 border border-amber-500/30 font-bold"
                        : "text-stone-300 hover:text-amber-200 hover:bg-stone-900/60"
                    }`}
                  >
                    <Icon className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Dimmed Backdrop when mobile drawer is open */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
