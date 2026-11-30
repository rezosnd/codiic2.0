"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, X } from "lucide-react";
import {
  WarpDialog,
  WarpDialogContent,
  useWarpDialogContext,
} from "@/components/ui/warp-dialog";

interface WelcomePopupProps {
  onOpenGetStarted: () => void;
  onOpenSeeHowItWorks: () => void;
}

const PopupCard: React.FC<WelcomePopupProps> = ({
  onOpenGetStarted,
  onOpenSeeHowItWorks,
}) => {
  const { setOpen } = useWarpDialogContext();

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14, filter: "blur(5px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <div className="relative w-[min(92vw,450px)]">
      {/* Rotating border beam */}
      <motion.div
        aria-hidden
        className="absolute -inset-[2px] rounded-[30px] overflow-hidden"
      >
        <motion.div
          className="absolute inset-[-100%] bg-[conic-gradient(from_0deg,transparent_0deg,transparent_60deg,#10B981_120deg,#D5AD5C_180deg,transparent_240deg,transparent_360deg)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Card */}
      <div className="relative rounded-[28px] bg-gradient-to-b from-[#FDFCFA] via-[#FAF9F4] to-[#EFF6F1] border border-[#0C1A33]/10 shadow-[0_40px_100px_-24px_rgba(4,47,38,0.45),0_4px_18px_-4px_rgba(4,47,38,0.1)] overflow-hidden text-left">
        {/* Ambient mint + sky glows, dot texture */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[420px] h-[220px] rounded-full bg-[#34D399]/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -right-16 w-[280px] h-[280px] rounded-full bg-[#D8EEF9]/80 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.05] bg-[radial-gradient(#064E3B_1px,transparent_1px)] [background-size:20px_20px]"
        />

        {/* Header row: real logo + close */}
        <div className="relative flex items-center justify-between px-6 sm:px-8 pt-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo_with_text.png"
            alt="CODIIC"
            className="h-7 w-auto object-contain"
          />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#0C1A33]/40 hover:text-[#0C1A33] hover:bg-[#0C1A33]/5 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative px-6 sm:px-8 pb-8">
          {/* Headline */}
          <motion.h2
            {...enter(0.15)}
            className="mt-6 text-[27px] sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.15] text-[#0C1A33]"
          >
            First click to repeat purchase —{" "}
            <span className="bg-gradient-to-r from-[#059669] to-[#0D9488] bg-clip-text text-transparent">
              all in one stream.
            </span>
          </motion.h2>

          <motion.p
            {...enter(0.25)}
            className="mt-3.5 text-[14px] leading-relaxed text-[#0C1A33]/60"
          >
            Every lead, chat, order and ticket stays connected in one workspace.
            Your site + WhatsApp, live in 2 minutes.
          </motion.p>

          {/* Trust ticks */}
          <motion.div
            {...enter(0.35)}
            className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5"
          >
            {["₹1/day", "2 min setup", "No credit card"].map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0C1A33]/60"
              >
                <Check className="w-3.5 h-3.5 text-[#059669]" strokeWidth={3} />
                {t}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div {...enter(0.45)} className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenGetStarted();
              }}
              className="group relative w-full sm:flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#065F46] to-[#043B2C] px-6 text-sm font-bold text-white shadow-[0_16px_36px_-10px_rgba(6,78,59,0.6)] transition-all duration-200 hover:shadow-[0_20px_44px_-10px_rgba(6,78,59,0.7)] hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer overflow-hidden whitespace-nowrap"
            >
              <span
                aria-hidden
                className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              Create your workspace
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenSeeHowItWorks();
              }}
              className="w-full sm:w-auto inline-flex h-12 items-center justify-center rounded-full border border-[#0C1A33]/12 bg-white px-5 text-sm font-semibold text-[#0C1A33] transition-all duration-200 hover:border-[#0C1A33]/25 hover:bg-[#F7F6F0] active:scale-[0.97] cursor-pointer whitespace-nowrap"
            >
              See how it works →
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export const WelcomePopup: React.FC<WelcomePopupProps> = (props) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("codiic-welcome-shown")) return;
    } catch {
      /* storage unavailable — still show */
    }
    const t = window.setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem("codiic-welcome-shown", "1");
      } catch {
        /* ignore */
      }
    }, 7000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <WarpDialog open={open} onOpenChange={setOpen}>
      <WarpDialogContent>
        <PopupCard {...props} />
      </WarpDialogContent>
    </WarpDialog>
  );
};
