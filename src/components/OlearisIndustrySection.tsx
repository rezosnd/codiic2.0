"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import InteractiveBentoGallery, {
  type MediaItemType,
} from "@/components/ui/interactive-bento-gallery";

/* ─── Bento media — CODIIC industries ─────────────────────────────────────── */
const MEDIA_ITEMS: MediaItemType[] = [
  {
    id: 1,
    type: "image",
    title: "Retail & D2C eCommerce",
    desc: "Storefronts, multi-currency checkout & WhatsApp tracking updates.",
    url: "/images/industries/retail.jpg",
    span: "md:col-span-2 md:row-span-4 sm:col-span-2 sm:row-span-3",
  },
  {
    id: 2,
    type: "image",
    title: "Services & Consultants",
    desc: "Booking calendars, agent assignment & automated reminders.",
    url: "/images/industries/services.jpg",
    span: "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 3,
    type: "image",
    title: "Real Estate & Developers",
    desc: "Property pages, lead capture & AI voice-booked site visits.",
    url: "/images/industries/real-estate.jpg",
    span: "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 7,
    type: "image",
    title: "Website Studio",
    desc: "Drag-and-drop themes, pages & instant publish.",
    url: "/images/website-builder-studio.jpg",
    span: "md:col-span-2 md:row-span-2 sm:col-span-2 sm:row-span-2",
  },
  {
    id: 4,
    type: "image",
    title: "Creative Agencies",
    desc: "Rapid client launches, multi-client inbox & retainer invoicing.",
    url: "/images/industries/agencies.jpg",
    span: "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 5,
    type: "image",
    title: "Education & Coaching",
    desc: "Admissions pages, course brochures & automated fee reminders.",
    url: "/images/industries/education.jpg",
    span: "md:col-span-1 md:row-span-2 sm:col-span-1 sm:row-span-2",
  },
  {
    id: 6,
    type: "image",
    title: "Hospitality & Cafes",
    desc: "QR menus, slot reservations & WhatsApp loyalty broadcasts.",
    url: "/images/industries/hospitality.jpg",
    span: "md:col-span-2 md:row-span-2 sm:col-span-2 sm:row-span-2",
  },
];

interface OlearisIndustrySectionProps {
  onOpenGetStarted: () => void;
}

/* ─── Main Section ────────────────────────────────────────────────────────── */
export const OlearisIndustrySection: React.FC<OlearisIndustrySectionProps> = ({
  onOpenGetStarted,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setIsInView(true); obs.disconnect(); } },
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-labelledby="solutions-heading"
      className="relative py-14 sm:py-24 bg-white overflow-hidden"
    >
      {/* Subtle dot grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" aria-hidden />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F0EA] border border-[#064E3B]/20 text-[#043B2C] text-[11px] font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-3 h-3" />
            Industry Workflows
          </div>
          <h2
            id="solutions-heading"
            className="text-[26px] sm:text-[42px] lg:text-[50px] font-extrabold text-[#111827] tracking-[-0.03em] leading-[1.08] mb-3"
          >
            Made for the way your{" "}
            <em className="font-serif italic font-normal text-[#043B2C] not-italic">
              business works.
            </em>
          </h2>
          <p className="text-[14px] sm:text-[16px] text-[#4B5563] leading-relaxed">
            Whether you run a retail shop, advisory practice, or agency anywhere in the world, CODIIC connects your daily customer operations.
          </p>
        </div>
      </div>

      {/* ══ Interactive bento gallery — drag tiles to rearrange, tap to zoom ══ */}
      <div
        className="relative transition-opacity duration-700"
        style={{ opacity: isInView ? 1 : 0 }}
      >
        <InteractiveBentoGallery mediaItems={MEDIA_ITEMS} />
      </div>

      {/* CTA */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center -mt-6">
          <button
            type="button"
            onClick={onOpenGetStarted}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111827] hover:bg-[#064E3B] text-white text-[14px] font-bold shadow-lg shadow-black/10 hover:shadow-[#064E3B]/25 transition-all duration-200 active:scale-[0.97]"
          >
            Start free — works for any industry
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
