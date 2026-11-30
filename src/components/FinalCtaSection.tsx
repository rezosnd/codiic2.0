"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { FloatingPaths } from "./ui/background-paths";
import { BipsyncHeroCanvas } from "./BipsyncHeroCanvas";
import { RupeeOfferPill } from "./RupeeOffer";

interface FinalCtaSectionProps {
  onOpenGetStarted: () => void;
  onOpenSeeHowItWorks: () => void;
  pillLabel?: string;
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  subNote?: string;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onOpenGetStarted,
  onOpenSeeHowItWorks,
  pillLabel = "Ab alag-alag apps ka kharcha band! Start at ₹1/day",
  headline = "One Platform. Your Entire Business. Start Today.",
  subheadline = "Drag-and-drop your storefront, connect WhatsApp & Instagram in 2 minutes, and scale with AI automation & ad intelligence — start free today.",
  ctaLabel = "Create Your Free Workspace",
  subNote = "2 minute mein apni dukaan online lao · Free forever plan · No credit card required",
}) => {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32 bg-[#111827] text-white">
      {/* Bipsync-inspired Interactive Hexagonal Mesh Background (Dark Theme) */}
      <BipsyncHeroCanvas theme="dark" className="absolute inset-0 pointer-events-none z-0 overflow-hidden" />

      {/* Animated floating paths — emerald streams flowing over the mesh */}
      <FloatingPaths position={1} color="#34D399" opacity={1} />
      <FloatingPaths position={-1} color="#9FE8C5" opacity={0.6} />

      {/* Background glowing aura in green */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[380px] bg-gradient-to-r from-[#064E3B]/25 via-[#043B2C]/20 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#064E3B_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 z-10">
        
        <RupeeOfferPill dark label={pillLabel} />

        {/* Headline — staggered letter reveal */}
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] max-w-3xl mx-auto">
          {headline.split(" ").map((word, wi) => (
            <span key={wi} className="inline-block mr-3 last:mr-0">
              {word.split("").map((letter, li) => (
                <motion.span
                  key={`${wi}-${li}`}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: wi * 0.08 + li * 0.025,
                    type: "spring",
                    stiffness: 160,
                    damping: 24,
                  }}
                  className="inline-block bg-gradient-to-b from-white to-white/75 bg-clip-text text-transparent"
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>

        {/* Description */}
        <p className="text-base sm:text-lg text-gray-300 max-w-xl mx-auto leading-relaxed">
          {subheadline}
        </p>

        {/* CTA Buttons (Dropship.io dual button group) */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 max-w-md mx-auto">
          <button
            onClick={onOpenGetStarted}
            className="w-full sm:w-auto group px-8 py-3.5 sm:py-4 rounded-full bg-[#064E3B] hover:bg-[#043B2C] text-white text-base font-bold shadow-xl shadow-[#064E3B]/25 hover:shadow-2xl hover:shadow-[#064E3B]/35 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onOpenSeeHowItWorks}
            className="w-full sm:w-auto px-6 py-3.5 sm:py-4 rounded-full bg-white/10 hover:bg-white/15 text-white text-sm font-semibold border border-white/20 transition-all flex items-center justify-center gap-2 backdrop-blur-xs active:scale-95 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 text-[#064E3B] fill-[#064E3B]" />
            <span>See how it works</span>
          </button>
        </div>

        <p className="text-xs text-gray-400 pt-2">{subNote}</p>

      </div>
    </section>
  );
};
