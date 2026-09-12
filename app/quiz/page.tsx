import React from "react";
import Quiz from "@/components/quiz/Quiz";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4efe6] pt-24 sm:pt-28 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="mb-6 sm:mb-8">
        <Link
          href="/"
          className="min-h-[44px] inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-amber-400 hover:text-amber-200 transition-colors focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>RETURN TO EXHIBITION</span>
        </Link>
      </div>

      <Quiz />
    </div>
  );
}
