"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { createTileIcon, type TileIcon } from "./ColorfulProductIcons";

/* ─── App icons — uniform gradient tiles, CODIIC's own icon language ───────── */

const WebsiteIcon = createTileIcon(
  "Website",
  "#38BDF8",
  "#2563EB",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
    <path d="M2 12h20" />
  </>
);

const StorefrontIcon = createTileIcon(
  "Storefront",
  "#FB923C",
  "#C2410C",
  <>
    <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
    <path d="M3 6h18" />
    <path d="M16 10a4 4 0 0 1-8 0" />
  </>
);

const CrmIcon = createTileIcon(
  "CRM 360",
  "#F472B6",
  "#DB2777",
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </>
);

const InboxIcon = createTileIcon(
  "Inbox",
  "#22D3EE",
  "#0284C7",
  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
);

const AutomationIcon = createTileIcon(
  "Automation",
  "#A78BFA",
  "#7C3AED",
  <>
    <rect width="8" height="8" x="3" y="3" rx="2" />
    <path d="M7 11v4a2 2 0 0 0 2 2h4" />
    <rect width="8" height="8" x="13" y="13" rx="2" />
  </>
);

const AiIcon = createTileIcon(
  "AI Assistant",
  "#E879F9",
  "#A21CAF",
  <>
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </>
);

const SalesIcon = createTileIcon(
  "Sales",
  "#4ADE80",
  "#15803D",
  <>
    <path d="M16 7h6v6" />
    <path d="m22 7-8.5 8.5-5-5L2 17" />
  </>
);

const VoiceIcon = createTileIcon(
  "Voice Calls",
  "#FB7185",
  "#BE123C",
  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
);

const BroadcastsIcon = createTileIcon(
  "Broadcasts",
  "#FCD34D",
  "#D97706",
  <>
    <path d="m3 11 18-5v12L3 14v-3z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </>
);

const BookingsIcon = createTileIcon(
  "Bookings",
  "#34D399",
  "#0891B2",
  <>
    <path d="M8 2v4" />
    <path d="M16 2v4" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
    <path d="M3 10h18" />
    <path d="m9 16 2 2 4-4" />
  </>
);

const CatalogIcon = createTileIcon(
  "Catalog",
  "#818CF8",
  "#4338CA",
  <>
    <path d="m7.5 4.27 9 5.15" />
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </>
);

const AnalyticsIcon = createTileIcon(
  "Analytics",
  "#2DD4BF",
  "#0F766E",
  <>
    <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
    <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
  </>
);

const AdLibraryIcon = createTileIcon(
  "Ad Library",
  "#C084FC",
  "#7E22CE",
  <>
    <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
    <path d="m6.2 5.3 3.1 3.9" />
    <path d="m12.4 3.4 3.1 4" />
    <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
  </>
);

const AdTrackerIcon = createTileIcon(
  "Ad Tracker",
  "#F87171",
  "#DC2626",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="M22 12h-4" />
    <path d="M6 12H2" />
    <path d="M12 6V2" />
    <path d="M12 22v-4" />
  </>
);

const CompetitorsIcon = createTileIcon(
  "Competitors",
  "#FDE047",
  "#CA8A04",
  <>
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </>
);

const IntegrationsIcon = createTileIcon(
  "Integrations",
  "#7DD3FC",
  "#0369A1",
  <>
    <rect width="7" height="7" x="14" y="3" rx="1" />
    <path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" />
  </>
);

const KnowledgeIcon = createTileIcon(
  "Knowledge",
  "#94A3B8",
  "#334155",
  <>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
  </>
);

const RetailIcon = createTileIcon(
  "Retail POS",
  "#A3E635",
  "#4D7C0F",
  <>
    <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
    <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
    <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
    <path d="M2 7h20" />
    <path d="M22 7v3a2 2 0 0 1-2 2 2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
  </>
);

const InvoicingIcon = createTileIcon(
  "Invoicing",
  "#34D399",
  "#065F46",
  <>
    <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
    <path d="M9 7h6" />
    <path d="M9 9.5h6" />
    <path d="M12.5 7c2 0 3.5 1 3.5 2.5S14.5 13 12 13l5 6" />
  </>
);

const ProjectsIcon = createTileIcon(
  "Projects",
  "#F9A8D4",
  "#BE185D",
  <>
    <rect width="18" height="18" x="3" y="3" rx="2" />
    <path d="M8 7v7" />
    <path d="M12 7v4" />
    <path d="M16 7v9" />
  </>
);

const SignIcon = createTileIcon(
  "eSign",
  "#67E8F9",
  "#0E7490",
  <>
    <path d="m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" />
    <path d="M3 21a45.51 45.51 0 0 0 11.5-1.35" />
  </>
);

const HrIcon = createTileIcon(
  "HR",
  "#C4B5FD",
  "#6D28D9",
  <>
    <path d="M16 10h2" />
    <path d="M16 14h2" />
    <path d="M6.17 15a3 3 0 0 1 5.66 0" />
    <circle cx="9" cy="11" r="2" />
    <rect x="2" y="5" width="20" height="14" rx="2" />
  </>
);

const HelpdeskIcon = createTileIcon(
  "Helpdesk",
  "#93C5FD",
  "#1E40AF",
  <>
    <path d="M3 11a9 9 0 0 1 18 0" />
    <path d="M21 11v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
    <path d="M3 11v5a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z" />
    <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
  </>
);

/* ─── What CODIIC includes — each feature replaces paid tools ──────────────── */

interface CompareRow {
  feature: string;
  replaces: { icon: TileIcon; name: string }[];
  cost: string;
}

const ROWS: CompareRow[] = [
  { feature: "Website & Storefront", replaces: [{ icon: WebsiteIcon, name: "Wix" }, { icon: StorefrontIcon, name: "Shopify" }], cost: "₹2,400/mo" },
  { feature: "Omnichannel Inbox", replaces: [{ icon: InboxIcon, name: "Wati" }], cost: "₹3,000/mo" },
  { feature: "AI Assistant", replaces: [{ icon: AiIcon, name: "Chatbase" }], cost: "₹2,800/mo" },
  { feature: "CRM 360 & Pipeline", replaces: [{ icon: CrmIcon, name: "Salesforce" }, { icon: SalesIcon, name: "Pipedrive" }], cost: "₹8,500/mo" },
  { feature: "Automation & Integrations", replaces: [{ icon: AutomationIcon, name: "Zapier" }, { icon: IntegrationsIcon, name: "Make" }], cost: "₹4,000/mo" },
  { feature: "Broadcasts & Drips", replaces: [{ icon: BroadcastsIcon, name: "Mailchimp" }], cost: "₹2,200/mo" },
  { feature: "AI Voice Calls", replaces: [{ icon: VoiceIcon, name: "Exotel" }], cost: "₹4,500/mo" },
  { feature: "Bookings & Appointments", replaces: [{ icon: BookingsIcon, name: "Calendly" }], cost: "₹1,200/mo" },
  { feature: "Catalog & Orders", replaces: [{ icon: CatalogIcon, name: "Excel" }], cost: "₹1,500/mo" },
  { feature: "Analytics & Reports", replaces: [{ icon: AnalyticsIcon, name: "Tableau" }], cost: "₹7,000/mo" },
  { feature: "Ad Intelligence", replaces: [{ icon: AdLibraryIcon, name: "Foreplay" }, { icon: AdTrackerIcon, name: "Triple Whale" }, { icon: CompetitorsIcon, name: "Similarweb" }], cost: "₹9,000/mo" },
  { feature: "Knowledge Base", replaces: [{ icon: KnowledgeIcon, name: "Notion" }], cost: "₹800/mo" },
  { feature: "Retail POS", replaces: [{ icon: RetailIcon, name: "Lightspeed" }], cost: "₹3,500/mo" },
  { feature: "Invoicing & eSign", replaces: [{ icon: InvoicingIcon, name: "Vyapar" }, { icon: SignIcon, name: "DocuSign" }], cost: "₹2,200/mo" },
  { feature: "Projects & HR", replaces: [{ icon: ProjectsIcon, name: "Asana" }, { icon: HrIcon, name: "Keka" }], cost: "₹2,800/mo" },
  { feature: "Helpdesk & Tickets", replaces: [{ icon: HelpdeskIcon, name: "Zendesk" }], cost: "₹4,200/mo" },
];

/* ─── Section ──────────────────────────────────────────────────────────────── */

interface AppsComparisonSectionProps {
  onOpenGetStarted?: () => void;
}

/* Pointer-tracked emerald glow — shared inline style per element */
const glowStyle = (radius: number, border = 1.5): React.CSSProperties =>
  ({
    "--base": 160,
    "--spread": 80,
    "--radius": radius,
    "--border": border,
    "--backdrop": "hsl(160 30% 60% / 0.06)",
    "--backup-border": "var(--backdrop)",
    "--size": 230,
    "--outer": 1,
    "--border-size": "calc(var(--border, 2) * 1px)",
    "--spotlight-size": "calc(var(--size, 150) * 1px)",
    "--hue": "calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))",
    border: "var(--border-size) solid var(--backup-border)",
    position: "relative",
  }) as React.CSSProperties;

export const AppsComparisonSection: React.FC<AppsComparisonSectionProps> = ({
  onOpenGetStarted,
}) => {
  const panelRef = useRef<HTMLDivElement>(null);

  // Track the pointer once — CSS vars set on the panel flow down to every
  // data-glow row, and fixed-attachment backgrounds land under the cursor.
  useEffect(() => {
    const sync = (e: PointerEvent) => {
      const el = panelRef.current;
      if (!el) return;
      el.style.setProperty("--x", e.clientX.toFixed(2));
      el.style.setProperty("--xp", (e.clientX / window.innerWidth).toFixed(2));
      el.style.setProperty("--y", e.clientY.toFixed(2));
      el.style.setProperty("--yp", (e.clientY / window.innerHeight).toFixed(2));
    };
    document.addEventListener("pointermove", sync);
    return () => document.removeEventListener("pointermove", sync);
  }, []);

  return (
    <section id="one-platform" className="relative bg-transparent py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Heading ─────────────────────────────────────────── */}
        <div className="text-center max-w-[900px] mx-auto">
          <p className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.24em] text-[#08745A]">
            The old way vs. the CODIIC way
          </p>
          <h2 className="mt-4 text-[32px] sm:text-5xl lg:text-[56px] font-bold text-[#111827] tracking-[-0.035em] leading-[1.06]">
            Too many tools.{" "}
            <span className="text-[#08745A]">One better way</span> to run your
            business.
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#64706B] leading-relaxed max-w-2xl mx-auto">
            Your website, customer conversations, sales, payments, and operations
            shouldn&apos;t live in separate systems. CODIIC brings everything
            together in one connected platform.
          </p>
        </div>

        {/* ── Comparison table ────────────────────────────────── */}
        <div className="mt-12 sm:mt-16 max-w-6xl mx-auto">
          <div
            ref={panelRef}
            data-glow
            style={glowStyle(28)}
            className="relative rounded-[28px] bg-[linear-gradient(165deg,#0C1A33_0%,#0A1F26_45%,#06251C_100%)] shadow-[0_50px_90px_-45px_rgba(11,21,38,0.55)] px-4 py-8 sm:px-8 sm:py-10 overflow-hidden"
          >
            {/* Top emerald glow + hairline + bottom green wash */}
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full bg-[#34D399]/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 -right-24 w-96 h-96 rounded-full bg-[#0E7A5C]/20 blur-3xl" />
            <div className="pointer-events-none absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#34D399]/60 to-transparent" />

            <h3 className="relative text-center text-xl sm:text-2xl lg:text-[28px] font-bold text-white tracking-tight">
              What&apos;s included with CODIIC
            </h3>
            <p className="relative mt-2 text-center text-[13px] text-slate-400 font-medium">
              Every tool below. Every feature. One login.
            </p>

            {/* Column headers (desktop) */}
            <div className="relative mt-8 hidden sm:grid grid-cols-[1.3fr_1fr_0.8fr_0.6fr] items-center gap-x-4 px-5 pb-3">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Features
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Replaces
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">
                Other tools
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#34D399] flex items-center gap-1.5">
                <Image
                  src="/logo_withot text.png"
                  alt="CODIIC"
                  width={14}
                  height={14}
                  className="object-contain"
                />
                CODIIC
              </span>
            </div>

            {/* Rows — mobile: compact 2-col cards */}
            <div className="relative grid grid-cols-2 gap-2 sm:hidden">
              {ROWS.map((row, i) => (
                <div
                  key={row.feature}
                  data-glow
                  style={glowStyle(12)}
                  className="rounded-xl bg-white/[0.04] p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center -space-x-1.5">
                      {row.replaces.map((r) => {
                        const Icon = r.icon;
                        return (
                          <span
                            key={r.name}
                            title={r.name}
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center ring-2 ring-[#0A1730]"
                          >
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                        );
                      })}
                    </span>
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ type: "spring", stiffness: 420, damping: 18, delay: i * 0.04 }}
                      className="w-6 h-6 rounded-full bg-[#0C1B33] ring-1 ring-[#34D399]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_10px_rgba(52,211,153,0.3)] flex items-center justify-center shrink-0 animate-check-glow"
                    >
                      <Check className="w-3 h-3 text-[#34D399] [filter:drop-shadow(0_0_4px_rgba(52,211,153,0.9))]" strokeWidth={3.5} />
                    </motion.span>
                  </div>
                  <p className="mt-2.5 text-[11px] font-bold text-white uppercase tracking-wide leading-tight">
                    {row.feature}
                  </p>
                  <p className="mt-0.5 text-[10px] font-semibold text-slate-400">{row.cost}</p>
                </div>
              ))}
            </div>

            {/* Rows — desktop: pill table */}
            <div className="relative hidden sm:flex flex-col gap-2.5">
              {ROWS.map((row, i) => (
                <div
                  key={row.feature}
                  data-glow
                  style={glowStyle(999)}
                  className="group grid grid-cols-[1.3fr_1fr_0.8fr_0.6fr] items-center gap-x-4 rounded-full bg-white/[0.04] px-5 py-3 transition-colors duration-200 hover:bg-white/[0.07]"
                >
                  {/* Feature */}
                  <span className="text-[13px] font-bold text-white uppercase tracking-wide truncate">
                    {row.feature}
                  </span>

                  {/* Replaces */}
                  <span className="flex items-center -space-x-1.5 h-full border-l border-white/10 pl-5">
                    {row.replaces.map((r) => {
                      const Icon = r.icon;
                      return (
                        <span
                          key={r.name}
                          title={r.name}
                          className="w-8 h-8 rounded-full bg-white flex items-center justify-center ring-2 ring-[#0A1730] transition-transform duration-200 group-hover:-translate-y-0.5"
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                      );
                    })}
                  </span>

                  {/* Other tools cost */}
                  <span className="flex items-center h-full border-l border-white/10 pl-5 text-[13px] font-bold text-white uppercase tracking-wide">
                    {row.cost}
                  </span>

                  {/* CODIIC included check */}
                  <span className="flex items-center h-full border-l border-white/10 pl-5">
                    <motion.span
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ type: "spring", stiffness: 420, damping: 18, delay: i * 0.04 }}
                      className="w-8 h-8 rounded-full bg-[#0C1B33] ring-1 ring-[#34D399]/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_12px_rgba(52,211,153,0.35)] flex items-center justify-center animate-check-glow"
                    >
                      <Check className="w-4 h-4 text-[#34D399] [filter:drop-shadow(0_0_5px_rgba(52,211,153,0.9))]" strokeWidth={3.5} />
                    </motion.span>
                  </span>
                </div>
              ))}
            </div>

            {/* Overall price row */}
            <div
              data-glow
              style={glowStyle(999)}
              className="relative mt-2 sm:mt-2.5 grid grid-cols-[1fr_auto] sm:grid-cols-[1.3fr_1fr_0.8fr_0.6fr] items-center gap-x-4 rounded-2xl sm:rounded-full bg-[#34D399]/10 px-4 sm:px-5 py-4"
            >
              <span className="text-[12px] sm:text-[13px] font-bold text-[#34D399] uppercase tracking-[0.18em]">
                Overall price
                <span className="block sm:hidden mt-0.5 text-[10px] font-semibold text-slate-400 normal-case tracking-normal line-through">
                  ₹60,000+/month
                </span>
              </span>
              <span className="hidden sm:block" />
              <span className="hidden sm:block text-[13px] font-bold text-slate-300 line-through decoration-slate-500">
                ₹60,000+/month
              </span>
              <span className="justify-self-end sm:justify-self-start text-lg sm:text-xl font-extrabold text-[#34D399] tracking-tight whitespace-nowrap">
                ₹1<span className="text-[13px] font-bold">/day</span>
              </span>
            </div>

            {/* CTA */}
            <div className="relative mt-7 flex justify-center">
              <button
                type="button"
                onClick={onOpenGetStarted}
                className="group inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-[#E8F5EF] text-[#0B1526] text-sm font-bold shadow-[0_16px_40px_-14px_rgba(255,255,255,0.35)] transition-all duration-200 active:scale-[0.98] cursor-pointer"
              >
                Start free — ₹1/day
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
