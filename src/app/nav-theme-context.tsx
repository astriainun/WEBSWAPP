import { createContext, useContext, useState, ReactNode } from "react";
import { localStorage } from "./utils/storage";


export type NavThemeId =
  | "default"
  | "app"
  | "light"
  | "softlilac"
  | "y2k"
  | "ecogreen"
  | "cyanblue"
  | "frutiger"
  | "cutepink"
  | "neocity"
  | "genxclub"
  | "oceanbreeze"
  | "matchalatte"
  | "sunsetblossom"
  | "frozenice"
  | "shinygreen";

export interface NavThemeTokens {
  id: NavThemeId;
  name: string;
  emoji: string;

  // ── PAGE BACKGROUND ───────────────────────
  pageBg: string;
  pageBgGradient: string;
  pageTopGlow: string;
  pageBottomGlow: string;
  gridLineColor: string;
  orbColors: [string, string, string, string, string];

  // ── TYPOGRAPHY ────────────────────────────
  headingColor: string;
  accentGradient: string;
  bodyColor: string;
  mutedColor: string;
  accentColor: string;

  // ── UI ELEMENTS ───────────────────────────
  chipBorder: string;
  chipBg: string;
  chipColor: string;
  cardBg: string; // glass effect
  cardBorder: string;
  cardTitleColor: string;
  cardDescColor: string;

  // ── HERO ──────────────────────────────────
  heroGlow: string;
  heroBtnBorder: string;
  heroBtnBg: string;
  heroBtnColor: string;

  // ── DECORATIVE ────────────────────────────
  bubbleBg: string;
  bubbleBorder: string;
  bubbleColor: string;
  logoGlow: string;
  mascotGlow: string;

  // ── CTA & FOOTER ─────────────────────────
  ctaContainerBg: string;
  ctaContainerBorder: string;
  ctaHeadingColor: string;
  ctaBodyColor: string;
  footerBorder: string;
  footerTextColor: string;
  footerTaglineColor: string;

  // ── STATE CHANGES ─────────────────────────
  scrolledBg: string;
  scrolledBorder: string;
  logoIconGradient: string;
  logoTextColor: string;
  btnBorder: string;
  btnBg: string;
  btnColor: string;

  dropdownBg: string;
  dropdownBorder: string;
  dropdownItemColor: string;
  dropdownSelectedBg: string;
  dropdownSelectedBorder: string;
  dropdownSelectedColor: string;
  ctaGradient: string;
  ctaShadow: string;
}

export const NAV_THEMES: NavThemeTokens[] = [
  // ── DEFAULT (Space/Dark) ─────────────────────────────────────────────────
  {
    id: "default",
    name: "Default",
    emoji: "",
    pageBg: "#070d1f",
    pageBgGradient:
      "linear-gradient(135deg,#0a1628 0%,#0d1f3c 50%,#070d1f 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(34,211,238,0.07),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(99,102,241,0.08),transparent)",
    gridLineColor: "rgba(148,213,255,0.3)",
    orbColors: [
      "radial-gradient(circle,rgba(34,211,238,0.12),rgba(20,184,166,0.04),transparent)",
      "radial-gradient(circle,rgba(99,102,241,0.12),rgba(37,99,235,0.04),transparent)",
      "radial-gradient(circle,rgba(139,92,246,0.10),rgba(109,40,217,0.04),transparent)",
      "radial-gradient(circle,rgba(56,189,248,0.10),rgba(20,184,166,0.04),transparent)",
      "radial-gradient(circle,rgba(96,165,250,0.08),rgba(99,102,241,0.04),transparent)",
    ],
    headingColor: "#ffffff",
    accentGradient:
      "linear-gradient(135deg,#22d3ee 0%,#818cf8 50%,#34d399 100%)",
    bodyColor: "#94a3b8",
    mutedColor: "#64748b",
    accentColor: "#22d3ee",
    chipBorder: "rgba(99,102,241,0.25)",
    chipBg: "rgba(99,102,241,0.08)",
    chipColor: "#a5b4fc",
    cardBg: "rgba(10,22,40,0.5)",
    cardBorder: "rgba(148,213,255,0.12)",
    cardTitleColor: "#e2e8f0",
    cardDescColor: "#64748b",
    heroGlow:
      "radial-gradient(circle,rgba(34,211,238,0.18) 0%,rgba(99,102,241,0.12) 50%,transparent 70%)",
    heroBtnBorder: "rgba(148,213,255,0.2)",
    heroBtnBg: "rgba(148,213,255,0.04)",
    heroBtnColor: "#94d5ff",
    bubbleBg: "rgba(10,22,40,0.7)",
    bubbleBorder: "rgba(148,213,255,0.25)",
    bubbleColor: "#94d5ff",
    logoGlow: "drop-shadow(0 0 24px rgba(34,211,238,0.4))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(34,211,238,0.2))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(34,211,238,0.1) 0%,rgba(99,102,241,0.12) 50%,rgba(52,211,153,0.08) 100%)",
    ctaContainerBorder: "rgba(148,213,255,0.15)",
    ctaHeadingColor: "#f1f5f9",
    ctaBodyColor: "#64748b",
    footerBorder: "rgba(148,213,255,0.08)",
    footerTextColor: "#475569",
    footerTaglineColor: "#334155",
    scrolledBg: "rgba(10,22,40,0.82)",
    scrolledBorder: "rgba(34,211,238,0.1)",
    logoIconGradient: "linear-gradient(135deg,#22d3ee,#14b8a6)",
    logoTextColor: "#e0f7fa",
    btnBorder: "rgba(148,213,255,0.25)",
    btnBg: "rgba(148,213,255,0.06)",
    btnColor: "#94d5ff",
    ctaGradient: "linear-gradient(135deg,#22d3ee,#6366f1)",
    ctaShadow: "0 0 20px rgba(34,211,238,0.3)",
    dropdownBg: "rgba(8,18,40,0.97)",
    dropdownBorder: "rgba(148,213,255,0.15)",
    dropdownItemColor: "#94a3b8",
    dropdownSelectedBg: "rgba(34,211,238,0.15)",
    dropdownSelectedBorder: "rgba(34,211,238,0.3)",
    dropdownSelectedColor: "#22d3ee",
  },

  // ── APP (Matches student activity page) ──────────────────────────────────
  {
    id: "app",
    name: "Fresh Green",
    emoji: "",
    pageBg: "#f0fdf4",
    pageBgGradient:
      "linear-gradient(135deg,#f0fdf4 0%,#ecfdf5 50%,#d1fae5 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(16,185,129,0.12),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(5,150,105,0.08),transparent)",
    gridLineColor: "rgba(16,185,129,0.25)",
    orbColors: [
      "radial-gradient(circle,rgba(16,185,129,0.14),rgba(5,150,105,0.05),transparent)",
      "radial-gradient(circle,rgba(132,204,22,0.1),rgba(101,163,13,0.04),transparent)",
      "radial-gradient(circle,rgba(20,184,166,0.1),rgba(15,118,110,0.04),transparent)",
      "radial-gradient(circle,rgba(74,222,128,0.1),rgba(34,197,94,0.04),transparent)",
      "radial-gradient(circle,rgba(16,185,129,0.08),rgba(5,150,105,0.03),transparent)",
    ],
    headingColor: "#052e16",
    accentGradient:
      "linear-gradient(135deg,#16a34a 0%,#0d9488 60%,#16a34a 100%)",
    bodyColor: "#374151",
    mutedColor: "#6b7280",
    accentColor: "#16a34a",
    chipBorder: "rgba(16,185,129,0.3)",
    chipBg: "rgba(16,185,129,0.1)",
    chipColor: "#047857",
    cardBg: "rgba(255,255,255,0.75)",
    cardBorder: "rgba(16,185,129,0.18)",
    cardTitleColor: "#064e3b",
    cardDescColor: "#4b5563",
    heroGlow:
      "radial-gradient(circle,rgba(16,185,129,0.22) 0%,rgba(5,150,105,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(16,185,129,0.3)",
    heroBtnBg: "rgba(16,185,129,0.07)",
    heroBtnColor: "#047857",
    bubbleBg: "rgba(255,255,255,0.82)",
    bubbleBorder: "rgba(16,185,129,0.35)",
    bubbleColor: "#065f46",
    logoGlow: "drop-shadow(0 0 24px rgba(16,185,129,0.45))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(16,185,129,0.25))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(16,185,129,0.1) 0%,rgba(5,150,105,0.08) 50%,rgba(16,185,129,0.06) 100%)",
    ctaContainerBorder: "rgba(16,185,129,0.22)",
    ctaHeadingColor: "#052e16",
    ctaBodyColor: "#4b5563",
    footerBorder: "rgba(16,185,129,0.18)",
    footerTextColor: "#047857",
    footerTaglineColor: "#065f46",
    scrolledBg: "rgba(255,255,255,0.92)",
    scrolledBorder: "rgba(16,185,129,0.2)",
    logoIconGradient: "linear-gradient(135deg,#16a34a,#0d9488)",
    logoTextColor: "#064e3b",
    btnBorder: "rgba(16,185,129,0.3)",
    btnBg: "rgba(16,185,129,0.07)",
    btnColor: "#047857",
    ctaGradient: "linear-gradient(135deg,#16a34a,#0d9488)",
    ctaShadow: "0 0 20px rgba(16,185,129,0.3)",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(16,185,129,0.2)",
    dropdownItemColor: "#374151",
    dropdownSelectedBg: "rgba(16,185,129,0.1)",
    dropdownSelectedBorder: "rgba(16,185,129,0.35)",
    dropdownSelectedColor: "#047857",
  },

  // ── LIGHT ─────────────────────────────────────────────────────────────────
  {
    id: "light",
    name: "Light",
    emoji: "",
    pageBg: "#f8f7ff",
    pageBgGradient:
      "linear-gradient(135deg,#f8f7ff 0%,#f3f0ff 50%,#ede9fe 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(99,102,241,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(139,92,246,0.08),transparent)",
    gridLineColor: "rgba(99,102,241,0.2)",
    orbColors: [
      "radial-gradient(circle,rgba(99,102,241,0.12),rgba(79,70,229,0.05),transparent)",
      "radial-gradient(circle,rgba(139,92,246,0.1),rgba(109,40,217,0.04),transparent)",
      "radial-gradient(circle,rgba(167,139,250,0.1),rgba(124,58,237,0.04),transparent)",
      "radial-gradient(circle,rgba(129,140,248,0.1),rgba(99,102,241,0.04),transparent)",
      "radial-gradient(circle,rgba(196,181,253,0.08),rgba(139,92,246,0.03),transparent)",
    ],
    headingColor: "#1e1b4b",
    accentGradient:
      "linear-gradient(135deg,#6366f1 0%,#8b5cf6 50%,#a78bfa 100%)",
    bodyColor: "#374151",
    mutedColor: "#6b7280",
    accentColor: "#6366f1",
    chipBorder: "rgba(99,102,241,0.3)",
    chipBg: "rgba(99,102,241,0.08)",
    chipColor: "#4338ca",
    cardBg: "rgba(255,255,255,0.8)",
    cardBorder: "rgba(99,102,241,0.15)",
    cardTitleColor: "#1e1b4b",
    cardDescColor: "#4b5563",
    heroGlow:
      "radial-gradient(circle,rgba(99,102,241,0.2) 0%,rgba(139,92,246,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(99,102,241,0.25)",
    heroBtnBg: "rgba(99,102,241,0.06)",
    heroBtnColor: "#4338ca",
    bubbleBg: "rgba(255,255,255,0.82)",
    bubbleBorder: "rgba(99,102,241,0.28)",
    bubbleColor: "#3730a3",
    logoGlow: "drop-shadow(0 0 24px rgba(99,102,241,0.45))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(99,102,241,0.25))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(99,102,241,0.1) 0%,rgba(139,92,246,0.1) 50%,rgba(99,102,241,0.06) 100%)",
    ctaContainerBorder: "rgba(99,102,241,0.2)",
    ctaHeadingColor: "#1e1b4b",
    ctaBodyColor: "#4b5563",
    footerBorder: "rgba(99,102,241,0.12)",
    footerTextColor: "#4338ca",
    footerTaglineColor: "#3730a3",
    scrolledBg: "rgba(248,247,255,0.96)",
    scrolledBorder: "rgba(99,102,241,0.15)",
    logoIconGradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    logoTextColor: "#1e1b4b",
    btnBorder: "rgba(99,102,241,0.25)",
    btnBg: "rgba(99,102,241,0.06)",
    btnColor: "#4338ca",
    ctaGradient: "linear-gradient(135deg,#6366f1,#8b5cf6)",
    ctaShadow: "0 0 20px rgba(99,102,241,0.3)",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(99,102,241,0.2)",
    dropdownItemColor: "#374151",
    dropdownSelectedBg: "rgba(99,102,241,0.1)",
    dropdownSelectedBorder: "rgba(99,102,241,0.35)",
    dropdownSelectedColor: "#4338ca",
  },

  // ── SOFT LILAC ─────────────────────────────────────────────────────────────
  {
    id: "softlilac",
    name: "Soft Lilac",
    emoji: "🪻",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(192,132,252,0.3)",
    pageBg: "#faf5ff",
    pageBgGradient:
      "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #e9d5ff 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(216,180,254,0.4), transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(192,132,252,0.2), transparent)",
    gridLineColor: "rgba(216,180,254,0.4)",
    orbColors: [
      "radial-gradient(circle, rgba(216,180,254,0.6), rgba(216,180,254,0.1), transparent)",
      "radial-gradient(circle, rgba(192,132,252,0.5), rgba(192,132,252,0.1), transparent)",
      "radial-gradient(circle, rgba(233,213,255,0.5), rgba(233,213,255,0.1), transparent)",
      "radial-gradient(circle, rgba(168,85,247,0.3), rgba(168,85,247,0.1), transparent)",
      "radial-gradient(circle, rgba(245,208,254,0.4), rgba(245,208,254,0.1), transparent)",
    ],
    headingColor: "#7e22ce",
    accentGradient:
      "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #9333ea 100%)",
    bodyColor: "#6b21a8",
    mutedColor: "#9333ea",
    accentColor: "#a855f7",
    chipBorder: "rgba(216,180,254,0.5)",
    chipBg: "rgba(250,245,255,0.8)",
    chipColor: "#7e22ce",
    cardBg: "rgba(255,255,255,0.85)",
    cardBorder: "rgba(216,180,254,0.6)",
    cardTitleColor: "#6b21a8",
    cardDescColor: "#9333ea",
    heroGlow:
      "radial-gradient(circle, rgba(216,180,254,0.5) 0%, rgba(192,132,252,0.3) 50%, transparent 70%)",
    heroBtnBorder: "rgba(216,180,254,0.5)",
    heroBtnBg: "rgba(250,245,255,0.9)",
    heroBtnColor: "#7e22ce",
    bubbleBg: "rgba(255,255,255,0.95)",
    bubbleBorder: "rgba(216,180,254,0.6)",
    bubbleColor: "#7e22ce",
    logoGlow: "drop-shadow(0 0 20px rgba(192,132,252,0.6))",
    mascotGlow: "drop-shadow(0 15px 40px rgba(216,180,254,0.5))",
    ctaContainerBg:
      "linear-gradient(135deg, rgba(250,245,255,0.85) 0%, rgba(243,232,255,0.85) 50%, rgba(233,213,255,0.85) 100%)",
    ctaContainerBorder: "rgba(216,180,254,0.5)",
    ctaHeadingColor: "#6b21a8",
    ctaBodyColor: "#9333ea",
    footerBorder: "rgba(216,180,254,0.3)",
    footerTextColor: "#7e22ce",
    footerTaglineColor: "#581c87",
    scrolledBg: "rgba(250,245,255,0.92)",
    scrolledBorder: "rgba(216,180,254,0.5)",
    logoIconGradient: "linear-gradient(135deg, #c084fc, #9333ea)",
    logoTextColor: "#6b21a8",
    btnBorder: "rgba(216,180,254,0.4)",
    btnBg: "rgba(255,255,255,0.8)",
    btnColor: "#7e22ce",
    dropdownSelectedBg: "rgba(250,245,255,0.9)",
    dropdownSelectedBorder: "rgba(192,132,252,0.5)",
    dropdownSelectedColor: "#7e22ce",
    dropdownItemColor: "#a855f7",
    ctaGradient: "linear-gradient(135deg, #c084fc 0%, #a855f7 100%)",
    ctaShadow: "0 8px 25px rgba(192,132,252,0.4)",
  },

  // ── Y2K ───────────────────────────────────────────────────────────────────
  {
    id: "y2k",
    name: "Y2K",
    emoji: "🦄",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(236,72,153,0.35)",
    pageBg: "#fff0f5",
    pageBgGradient:
      "linear-gradient(135deg, #fdf4ff 0%, #ede9fe 25%, #e0f2fe 50%, #d1fae5 75%, #fef3c7 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(236,72,153,0.1), transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(167,139,250,0.15), transparent)",
    gridLineColor: "rgba(236,72,153,0.15)",
    orbColors: [
      "radial-gradient(circle, rgba(244,114,182,0.6), rgba(244,114,182,0.1), transparent)",
      "radial-gradient(circle, rgba(167,139,250,0.5), rgba(167,139,250,0.1), transparent)",
      "radial-gradient(circle, rgba(56,189,248,0.5), rgba(56,189,248,0.1), transparent)",
      "radial-gradient(circle, rgba(52,211,153,0.5), rgba(52,211,153,0.1), transparent)",
      "radial-gradient(circle, rgba(251,191,36,0.5), rgba(251,191,36,0.1), transparent)",
    ],
    headingColor: "#db2777",
    accentGradient:
      "linear-gradient(135deg, #ec4899 0%, #a855f7 50%, #14b8a6 100%)",
    bodyColor: "#52525b",
    mutedColor: "#71717a",
    accentColor: "#ec4899",
    chipBorder: "rgba(236,72,153,0.3)",
    chipBg: "rgba(253,244,255,0.8)",
    chipColor: "#db2777",
    cardBg: "rgba(255,255,255,0.85)",
    cardBorder: "rgba(236,72,153,0.25)",
    cardTitleColor: "#be185d",
    cardDescColor: "#64748b",
    heroGlow:
      "radial-gradient(circle, rgba(244,114,182,0.4) 0%, rgba(167,139,250,0.3) 50%, transparent 70%)",
    heroBtnBorder: "rgba(236,72,153,0.4)",
    heroBtnBg: "rgba(253,244,255,0.9)",
    heroBtnColor: "#db2777",
    bubbleBg: "rgba(255,255,255,0.95)",
    bubbleBorder: "rgba(236,72,153,0.35)",
    bubbleColor: "#db2777",
    logoGlow: "drop-shadow(0 0 20px rgba(244,114,182,0.7))",
    mascotGlow: "drop-shadow(0 15px 40px rgba(244,114,182,0.4))",
    ctaContainerBg:
      "linear-gradient(135deg, rgba(253,244,255,0.85) 0%, rgba(237,233,254,0.85) 50%, rgba(224,242,254,0.85) 100%)",
    ctaContainerBorder: "rgba(236,72,153,0.25)",
    ctaHeadingColor: "#be185d",
    ctaBodyColor: "#64748b",
    footerBorder: "rgba(236,72,153,0.15)",
    footerTextColor: "#db2777",
    footerTaglineColor: "#9d174d",
    scrolledBg: "rgba(253,244,255,0.92)",
    scrolledBorder: "rgba(236,72,153,0.35)",
    logoIconGradient: "linear-gradient(135deg, #ec4899, #a855f7)",
    logoTextColor: "#be185d",
    btnBorder: "rgba(236,72,153,0.3)",
    btnBg: "rgba(253,244,255,0.8)",
    btnColor: "#db2777",
    dropdownSelectedBg: "rgba(253,244,255,0.9)",
    dropdownSelectedBorder: "rgba(236,72,153,0.4)",
    dropdownSelectedColor: "#db2777",
    dropdownItemColor: "#a1a1aa",
    ctaGradient: "linear-gradient(135deg, #ec4899 0%, #a855f7 100%)",
    ctaShadow: "0 8px 25px rgba(236,72,153,0.4)",
  },

  // ── ECO GREEN ─────────────────────────────────────────────────────────────
  {
    id: "ecogreen",
    name: "Eco Green",
    emoji: "",
    pageBg: "#001408",
    pageBgGradient:
      "linear-gradient(135deg,#001e0c 0%,#002810 50%,#000d06 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(74,222,128,0.08),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(16,185,129,0.07),transparent)",
    gridLineColor: "rgba(74,222,128,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(74,222,128,0.14),rgba(34,197,94,0.05),transparent)",
      "radial-gradient(circle,rgba(132,204,22,0.12),rgba(101,163,13,0.04),transparent)",
      "radial-gradient(circle,rgba(20,184,166,0.12),rgba(15,118,110,0.04),transparent)",
      "radial-gradient(circle,rgba(134,239,172,0.1),rgba(74,222,128,0.04),transparent)",
      "radial-gradient(circle,rgba(16,185,129,0.1),rgba(5,150,105,0.04),transparent)",
    ],
    headingColor: "#f0fdf4",
    accentGradient:
      "linear-gradient(135deg,#4ade80 0%,#22d3ee 50%,#86efac 100%)",
    bodyColor: "#86efac",
    mutedColor: "#4ade80",
    accentColor: "#4ade80",
    chipBorder: "rgba(74,222,128,0.35)",
    chipBg: "rgba(74,222,128,0.08)",
    chipColor: "#86efac",
    cardBg: "rgba(0,20,10,0.6)",
    cardBorder: "rgba(74,222,128,0.18)",
    cardTitleColor: "#d1fae5",
    cardDescColor: "#4ade80",
    heroGlow:
      "radial-gradient(circle,rgba(74,222,128,0.2) 0%,rgba(16,185,129,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(74,222,128,0.3)",
    heroBtnBg: "rgba(74,222,128,0.07)",
    heroBtnColor: "#86efac",
    bubbleBg: "rgba(0,15,8,0.8)",
    bubbleBorder: "rgba(74,222,128,0.38)",
    bubbleColor: "#4ade80",
    logoGlow: "drop-shadow(0 0 24px rgba(74,222,128,0.5))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(74,222,128,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(74,222,128,0.1) 0%,rgba(16,185,129,0.1) 50%,rgba(74,222,128,0.06) 100%)",
    ctaContainerBorder: "rgba(74,222,128,0.2)",
    ctaHeadingColor: "#f0fdf4",
    ctaBodyColor: "#4ade80",
    footerBorder: "rgba(74,222,128,0.12)",
    footerTextColor: "#4ade80",
    footerTaglineColor: "#34d399",
    scrolledBg: "rgba(0,20,10,0.93)",
    scrolledBorder: "rgba(74,222,128,0.15)",
    logoIconGradient: "linear-gradient(135deg,#16a34a,#4ade80)",
    logoTextColor: "#86efac",
    btnBorder: "rgba(74,222,128,0.3)",
    btnBg: "rgba(74,222,128,0.07)",
    btnColor: "#4ade80",
    ctaGradient: "linear-gradient(135deg,#16a34a,#84cc16)",
    ctaShadow: "0 0 20px rgba(74,222,128,0.35)",
    dropdownBg: "rgba(0,15,8,0.98)",
    dropdownBorder: "rgba(74,222,128,0.18)",
    dropdownItemColor: "#4b5563",
    dropdownSelectedBg: "rgba(74,222,128,0.12)",
    dropdownSelectedBorder: "rgba(74,222,128,0.35)",
    dropdownSelectedColor: "#4ade80",
  },

  // ── CYAN BLUE ─────────────────────────────────────────────────────────────
  {
    id: "cyanblue",
    name: "Cyan Blue",
    emoji: "",
    pageBg: "#000a1e",
    pageBgGradient:
      "linear-gradient(135deg,#00112a 0%,#001730 50%,#00060f 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(6,182,212,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(14,165,233,0.08),transparent)",
    gridLineColor: "rgba(6,182,212,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(6,182,212,0.15),rgba(8,145,178,0.05),transparent)",
      "radial-gradient(circle,rgba(56,189,248,0.12),rgba(14,165,233,0.04),transparent)",
      "radial-gradient(circle,rgba(125,211,252,0.1),rgba(56,189,248,0.04),transparent)",
      "radial-gradient(circle,rgba(34,211,238,0.12),rgba(6,182,212,0.04),transparent)",
      "radial-gradient(circle,rgba(14,165,233,0.1),rgba(2,132,199,0.04),transparent)",
    ],
    headingColor: "#e0f2fe",
    accentGradient:
      "linear-gradient(135deg,#22d3ee 0%,#38bdf8 50%,#7dd3fc 100%)",
    bodyColor: "#7dd3fc",
    mutedColor: "#38bdf8",
    accentColor: "#22d3ee",
    chipBorder: "rgba(6,182,212,0.35)",
    chipBg: "rgba(6,182,212,0.08)",
    chipColor: "#67e8f9",
    cardBg: "rgba(0,15,35,0.6)",
    cardBorder: "rgba(6,182,212,0.18)",
    cardTitleColor: "#cffafe",
    cardDescColor: "#38bdf8",
    heroGlow:
      "radial-gradient(circle,rgba(6,182,212,0.22) 0%,rgba(14,165,233,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(6,182,212,0.3)",
    heroBtnBg: "rgba(6,182,212,0.07)",
    heroBtnColor: "#67e8f9",
    bubbleBg: "rgba(0,10,25,0.82)",
    bubbleBorder: "rgba(6,182,212,0.38)",
    bubbleColor: "#22d3ee",
    logoGlow: "drop-shadow(0 0 24px rgba(6,182,212,0.55))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(6,182,212,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(6,182,212,0.1) 0%,rgba(14,165,233,0.1) 50%,rgba(6,182,212,0.06) 100%)",
    ctaContainerBorder: "rgba(6,182,212,0.2)",
    ctaHeadingColor: "#e0f2fe",
    ctaBodyColor: "#38bdf8",
    footerBorder: "rgba(6,182,212,0.12)",
    footerTextColor: "#0ea5e9",
    footerTaglineColor: "#0284c7",
    scrolledBg: "rgba(0,10,30,0.91)",
    scrolledBorder: "rgba(6,182,212,0.15)",
    logoIconGradient: "linear-gradient(135deg,#0891b2,#38bdf8)",
    logoTextColor: "#cffafe",
    btnBorder: "rgba(6,182,212,0.3)",
    btnBg: "rgba(6,182,212,0.07)",
    btnColor: "#22d3ee",
    ctaGradient: "linear-gradient(135deg,#0891b2,#0ea5e9)",
    ctaShadow: "0 0 20px rgba(6,182,212,0.4)",
    dropdownBg: "rgba(0,8,25,0.97)",
    dropdownBorder: "rgba(6,182,212,0.18)",
    dropdownItemColor: "#64748b",
    dropdownSelectedBg: "rgba(6,182,212,0.12)",
    dropdownSelectedBorder: "rgba(6,182,212,0.4)",
    dropdownSelectedColor: "#22d3ee",
  },

  // ── FRUTIGER AERO ─────────────────────────────────────────────────────────
  {
    id: "frutiger",
    name: "Frutiger Aero",
    emoji: "",
    pageBg: "#e8f4ff",
    pageBgGradient:
      "linear-gradient(160deg,#ddf0ff 0%,#e8f6f0 40%,#d8f0ff 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(56,189,248,0.18),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(52,211,153,0.12),transparent)",
    gridLineColor: "rgba(56,189,248,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(56,189,248,0.18),rgba(14,165,233,0.06),transparent)",
      "radial-gradient(circle,rgba(52,211,153,0.14),rgba(16,185,129,0.05),transparent)",
      "radial-gradient(circle,rgba(125,211,252,0.14),rgba(56,189,248,0.05),transparent)",
      "radial-gradient(circle,rgba(167,243,208,0.14),rgba(74,222,128,0.05),transparent)",
      "radial-gradient(circle,rgba(186,230,253,0.12),rgba(56,189,248,0.04),transparent)",
    ],
    headingColor: "#0c4a6e",
    accentGradient:
      "linear-gradient(135deg,#0ea5e9 0%,#38bdf8 50%,#34d399 100%)",
    bodyColor: "#0f172a",
    mutedColor: "#334155",
    accentColor: "#0ea5e9",
    chipBorder: "rgba(56,189,248,0.4)",
    chipBg: "rgba(186,230,253,0.25)",
    chipColor: "#0369a1",
    cardBg: "rgba(255,255,255,0.65)",
    cardBorder: "rgba(56,189,248,0.25)",
    cardTitleColor: "#0c4a6e",
    cardDescColor: "#334155",
    heroGlow:
      "radial-gradient(circle,rgba(56,189,248,0.25) 0%,rgba(52,211,153,0.12) 50%,transparent 70%)",
    heroBtnBorder: "rgba(56,189,248,0.4)",
    heroBtnBg: "rgba(186,230,253,0.2)",
    heroBtnColor: "#0369a1",
    bubbleBg: "rgba(255,255,255,0.72)",
    bubbleBorder: "rgba(56,189,248,0.45)",
    bubbleColor: "#0369a1",
    logoGlow: "drop-shadow(0 0 24px rgba(56,189,248,0.55))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(56,189,248,0.3))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(56,189,248,0.12) 0%,rgba(52,211,153,0.1) 50%,rgba(56,189,248,0.08) 100%)",
    ctaContainerBorder: "rgba(56,189,248,0.35)",
    ctaHeadingColor: "#0c4a6e",
    ctaBodyColor: "#334155",
    footerBorder: "rgba(56,189,248,0.2)",
    footerTextColor: "#0369a1",
    footerTaglineColor: "#0284c7",
    scrolledBg: "rgba(200,235,255,0.22)",
    scrolledBorder: "rgba(56,189,248,0.4)",
    logoIconGradient: "linear-gradient(135deg,#0ea5e9,#38bdf8,#7dd3fc)",
    logoTextColor: "#0c4a6e",
    btnBorder: "rgba(56,189,248,0.4)",
    btnBg: "rgba(186,230,253,0.18)",
    btnColor: "#0369a1",
    ctaGradient: "linear-gradient(135deg,#0ea5e9,#38bdf8,#34d399)",
    ctaShadow:
      "0 4px 20px rgba(56,189,248,0.4), inset 0 1px 0 rgba(255,255,255,0.3)",
    dropdownBg: "rgba(240,248,255,0.96)",
    dropdownBorder: "rgba(56,189,248,0.35)",
    dropdownItemColor: "#374151",
    dropdownSelectedBg: "rgba(186,230,253,0.5)",
    dropdownSelectedBorder: "rgba(56,189,248,0.5)",
    dropdownSelectedColor: "#0369a1",
  },

  // ── CUTE PINK ─────────────────────────────────────────────────────────────
  {
    id: "cutepink",
    name: "Soft Pink",
    emoji: "🎀",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(255,182,193,0.5)",
    pageBg: "#fff0f5",
    pageBgGradient:
      "linear-gradient(135deg, #fff0f5 0%, #ffe4e1 50%, #ffd1dc 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,182,193,0.3), transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(255,105,180,0.15), transparent)",
    gridLineColor: "rgba(255,182,193,0.4)",
    orbColors: [
      "radial-gradient(circle, rgba(255,182,193,0.6), rgba(255,182,193,0.1), transparent)",
      "radial-gradient(circle, rgba(255,105,180,0.5), rgba(255,105,180,0.1), transparent)",
      "radial-gradient(circle, rgba(255,192,203,0.5), rgba(255,192,203,0.1), transparent)",
      "radial-gradient(circle, rgba(250,128,114,0.3), rgba(250,128,114,0.1), transparent)",
      "radial-gradient(circle, rgba(255,20,147,0.2), rgba(255,20,147,0.05), transparent)",
    ],
    headingColor: "#d81b60",
    accentGradient:
      "linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #f06292 100%)",
    bodyColor: "#5c2a3d",
    mutedColor: "#8e4a69",
    accentColor: "#ff69b4",
    chipBorder: "rgba(255,105,180,0.4)",
    chipBg: "rgba(255,240,245,0.8)",
    chipColor: "#d81b60",
    cardBg: "rgba(255,255,255,0.85)",
    cardBorder: "rgba(255,182,193,0.6)",
    cardTitleColor: "#c2185b",
    cardDescColor: "#7c4358",
    heroGlow:
      "radial-gradient(circle, rgba(255,182,193,0.5) 0%, rgba(255,105,180,0.3) 50%, transparent 70%)",
    heroBtnBorder: "rgba(255,105,180,0.5)",
    heroBtnBg: "rgba(255,240,245,0.9)",
    heroBtnColor: "#d81b60",
    bubbleBg: "rgba(255,255,255,0.95)",
    bubbleBorder: "rgba(255,182,193,0.6)",
    bubbleColor: "#d81b60",
    logoGlow: "drop-shadow(0 0 20px rgba(255,105,180,0.6))",
    mascotGlow: "drop-shadow(0 15px 40px rgba(255,182,193,0.5))",
    ctaContainerBg:
      "linear-gradient(135deg, rgba(255,240,245,0.85) 0%, rgba(255,228,225,0.85) 50%, rgba(255,209,220,0.85) 100%)",
    ctaContainerBorder: "rgba(255,182,193,0.5)",
    ctaHeadingColor: "#c2185b",
    ctaBodyColor: "#7c4358",
    footerBorder: "rgba(255,182,193,0.3)",
    footerTextColor: "#d81b60",
    footerTaglineColor: "#ad1457",
    scrolledBg: "rgba(255,240,245,0.92)",
    scrolledBorder: "rgba(255,182,193,0.5)",
    logoIconGradient: "linear-gradient(135deg, #ff69b4, #ff1493)",
    logoTextColor: "#c2185b",
    btnBorder: "rgba(255,105,180,0.4)",
    btnBg: "rgba(255,250,250,0.8)",
    btnColor: "#d81b60",
    dropdownSelectedBg: "rgba(255,240,245,0.9)",
    dropdownSelectedBorder: "rgba(255,105,180,0.5)",
    dropdownSelectedColor: "#d81b60",
    dropdownItemColor: "#a35f7a",
    ctaGradient: "linear-gradient(135deg, #ff69b4 0%, #ff1493 100%)",
    ctaShadow: "0 8px 25px rgba(255,105,180,0.4)",
  },

  // ── NEO CITY (Cyberpunk neon noir) ────────────────────────────────────────
  {
    id: "neocity",
    name: "Neo City",
    emoji: "",
    pageBg: "#050011",
    pageBgGradient:
      "linear-gradient(135deg,#080018 0%,#0d001f 50%,#03000a 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(255,45,120,0.13),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(0,229,255,0.1),transparent)",
    gridLineColor: "rgba(255,45,120,0.25)",
    orbColors: [
      "radial-gradient(circle,rgba(255,45,120,0.18),rgba(236,72,153,0.05),transparent)",
      "radial-gradient(circle,rgba(0,229,255,0.16),rgba(6,182,212,0.05),transparent)",
      "radial-gradient(circle,rgba(255,234,0,0.12),rgba(245,158,11,0.04),transparent)",
      "radial-gradient(circle,rgba(139,92,246,0.16),rgba(109,40,217,0.05),transparent)",
      "radial-gradient(circle,rgba(255,45,120,0.12),rgba(0,229,255,0.05),transparent)",
    ],
    headingColor: "#ffffff",
    accentGradient:
      "linear-gradient(135deg,#ff2d78 0%,#00e5ff 50%,#ffea00 100%)",
    bodyColor: "#d4aaff",
    mutedColor: "#8b3fc8",
    accentColor: "#ff2d78",
    chipBorder: "rgba(255,45,120,0.4)",
    chipBg: "rgba(255,45,120,0.08)",
    chipColor: "#ff6ea8",
    cardBg: "rgba(8,0,22,0.68)",
    cardBorder: "rgba(255,45,120,0.22)",
    cardTitleColor: "#f0e6ff",
    cardDescColor: "#8b3fc8",
    heroGlow:
      "radial-gradient(circle,rgba(255,45,120,0.25) 0%,rgba(0,229,255,0.12) 50%,transparent 70%)",
    heroBtnBorder: "rgba(0,229,255,0.35)",
    heroBtnBg: "rgba(0,229,255,0.07)",
    heroBtnColor: "#00e5ff",
    bubbleBg: "rgba(8,0,22,0.85)",
    bubbleBorder: "rgba(255,45,120,0.48)",
    bubbleColor: "#ff2d78",
    logoGlow: "drop-shadow(0 0 24px rgba(255,45,120,0.65))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(0,229,255,0.3))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(255,45,120,0.1) 0%,rgba(0,229,255,0.1) 50%,rgba(255,234,0,0.05) 100%)",
    ctaContainerBorder: "rgba(255,45,120,0.25)",
    ctaHeadingColor: "#ffffff",
    ctaBodyColor: "#8b3fc8",
    footerBorder: "rgba(255,45,120,0.12)",
    footerTextColor: "#8b3fc8",
    footerTaglineColor: "#6b1f98",
    scrolledBg: "rgba(5,0,17,0.93)",
    scrolledBorder: "rgba(255,45,120,0.3)",
    logoIconGradient: "linear-gradient(135deg,#ff2d78,#00e5ff)",
    logoTextColor: "#00e5ff",
    btnBorder: "rgba(255,45,120,0.38)",
    btnBg: "rgba(255,45,120,0.08)",
    btnColor: "#ff6ea8",
    ctaGradient: "linear-gradient(135deg,#ff2d78,#7c3aed,#00e5ff)",
    ctaShadow: "0 0 25px rgba(255,45,120,0.55), 0 0 50px rgba(0,229,255,0.2)",
    dropdownBg: "rgba(5,0,17,0.97)",
    dropdownBorder: "rgba(255,45,120,0.25)",
    dropdownItemColor: "#7c3aed",
    dropdownSelectedBg: "rgba(255,45,120,0.12)",
    dropdownSelectedBorder: "rgba(0,229,255,0.4)",
    dropdownSelectedColor: "#00e5ff",
  },

  // ── GEN X SOFT CLUB (Lo-fi warm pastel) ──────────────────────────────────
  {
    id: "genxclub",
    name: "Gen X Soft Club",
    emoji: "",
    pageBg: "#0f0a1a",
    pageBgGradient:
      "linear-gradient(135deg,#160d22 0%,#1c1130 50%,#0a0712 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(255,180,162,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(212,165,201,0.08),transparent)",
    gridLineColor: "rgba(212,165,201,0.18)",
    orbColors: [
      "radial-gradient(circle,rgba(255,180,162,0.14),rgba(255,154,128,0.05),transparent)",
      "radial-gradient(circle,rgba(212,165,201,0.14),rgba(192,132,252,0.05),transparent)",
      "radial-gradient(circle,rgba(168,197,160,0.12),rgba(134,239,172,0.04),transparent)",
      "radial-gradient(circle,rgba(196,167,231,0.12),rgba(167,139,250,0.04),transparent)",
      "radial-gradient(circle,rgba(255,180,162,0.1),rgba(212,165,201,0.04),transparent)",
    ],
    headingColor: "#f5e6d8",
    accentGradient:
      "linear-gradient(135deg,#ffb4a2 0%,#d4a5c9 50%,#a8c5a0 100%)",
    bodyColor: "#c9b8d4",
    mutedColor: "#8b7aa3",
    accentColor: "#ffb4a2",
    chipBorder: "rgba(212,165,201,0.35)",
    chipBg: "rgba(212,165,201,0.08)",
    chipColor: "#d4a5c9",
    cardBg: "rgba(20,12,35,0.6)",
    cardBorder: "rgba(212,165,201,0.18)",
    cardTitleColor: "#f5e6d8",
    cardDescColor: "#8b7aa3",
    heroGlow:
      "radial-gradient(circle,rgba(255,180,162,0.2) 0%,rgba(212,165,201,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(168,197,160,0.35)",
    heroBtnBg: "rgba(168,197,160,0.07)",
    heroBtnColor: "#a8c5a0",
    bubbleBg: "rgba(15,10,26,0.78)",
    bubbleBorder: "rgba(255,180,162,0.35)",
    bubbleColor: "#ffb4a2",
    logoGlow: "drop-shadow(0 0 24px rgba(255,180,162,0.5))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(212,165,201,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(255,180,162,0.1) 0%,rgba(212,165,201,0.1) 50%,rgba(168,197,160,0.06) 100%)",
    ctaContainerBorder: "rgba(255,180,162,0.2)",
    ctaHeadingColor: "#f5e6d8",
    ctaBodyColor: "#8b7aa3",
    footerBorder: "rgba(212,165,201,0.12)",
    footerTextColor: "#8b7aa3",
    footerTaglineColor: "#6b5a7e",
    scrolledBg: "rgba(12,8,22,0.91)",
    scrolledBorder: "rgba(255,180,162,0.2)",
    logoIconGradient: "linear-gradient(135deg,#ffb4a2,#d4a5c9)",
    logoTextColor: "#f5e6d8",
    btnBorder: "rgba(212,165,201,0.32)",
    btnBg: "rgba(212,165,201,0.07)",
    btnColor: "#d4a5c9",
    ctaGradient: "linear-gradient(135deg,#ffb4a2,#d4a5c9,#a8c5a0)",
    ctaShadow: "0 0 20px rgba(255,180,162,0.38)",
    dropdownBg: "rgba(10,6,20,0.97)",
    dropdownBorder: "rgba(212,165,201,0.18)",
    dropdownItemColor: "#6b5a7e",
    dropdownSelectedBg: "rgba(255,180,162,0.12)",
    dropdownSelectedBorder: "rgba(212,165,201,0.38)",
    dropdownSelectedColor: "#ffb4a2",
  },

  // ── OCEAN BREEZE ─────────────────────────────────────────────────────────
  {
    id: "oceanbreeze",
    name: "Ocean Breeze",
    emoji: "",
    pageBg: "#e0f2fe",
    pageBgGradient:
      "linear-gradient(135deg,#e0f2fe 0%,#bae6fd 50%,#7dd3fc 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(14,165,233,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(56,189,248,0.1),transparent)",
    gridLineColor: "rgba(14,165,233,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(56,189,248,0.15),rgba(14,165,233,0.05),transparent)",
      "radial-gradient(circle,rgba(20,184,166,0.12),rgba(13,148,136,0.04),transparent)",
      "radial-gradient(circle,rgba(14,165,233,0.1),rgba(2,132,199,0.04),transparent)",
      "radial-gradient(circle,rgba(56,189,248,0.12),rgba(14,165,233,0.04),transparent)",
      "radial-gradient(circle,rgba(125,211,252,0.1),rgba(56,189,248,0.04),transparent)",
    ],
    headingColor: "#082f49",
    accentGradient:
      "linear-gradient(135deg,#0ea5e9 0%,#22d3ee 50%,#0284c7 100%)",
    bodyColor: "#0284c7",
    mutedColor: "#0369a1",
    accentColor: "#0ea5e9",
    chipBorder: "rgba(14,165,233,0.35)",
    chipBg: "rgba(14,165,233,0.08)",
    chipColor: "#0284c7",
    cardBg: "rgba(224,242,254,0.6)",
    cardBorder: "rgba(14,165,233,0.18)",
    cardTitleColor: "#082f49",
    cardDescColor: "#0284c7",
    heroGlow:
      "radial-gradient(circle,rgba(14,165,233,0.2) 0%,rgba(2,132,199,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(14,165,233,0.3)",
    heroBtnBg: "rgba(14,165,233,0.07)",
    heroBtnColor: "#0284c7",
    bubbleBg: "rgba(240,249,255,0.8)",
    bubbleBorder: "rgba(14,165,233,0.38)",
    bubbleColor: "#0ea5e9",
    logoGlow: "drop-shadow(0 0 24px rgba(14,165,233,0.5))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(14,165,233,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(14,165,233,0.1) 0%,rgba(56,189,248,0.1) 50%,rgba(14,165,233,0.06) 100%)",
    ctaContainerBorder: "rgba(14,165,233,0.2)",
    ctaHeadingColor: "#082f49",
    ctaBodyColor: "#0284c7",
    footerBorder: "rgba(14,165,233,0.12)",
    footerTextColor: "#0284c7",
    footerTaglineColor: "#0369a1",
    scrolledBg: "rgba(224,242,254,0.93)",
    scrolledBorder: "rgba(14,165,233,0.15)",
    logoIconGradient: "linear-gradient(135deg,#0284c7,#22d3ee)",
    logoTextColor: "#082f49",
    btnBorder: "rgba(14,165,233,0.3)",
    btnBg: "rgba(14,165,233,0.07)",
    btnColor: "#0ea5e9",
    ctaGradient: "linear-gradient(135deg,#0369a1,#0ea5e9)",
    ctaShadow: "0 0 20px rgba(14,165,233,0.35)",
    dropdownBg: "rgba(240,249,255,0.98)",
    dropdownBorder: "rgba(14,165,233,0.18)",
    dropdownItemColor: "#0369a1",
    dropdownSelectedBg: "rgba(14,165,233,0.12)",
    dropdownSelectedBorder: "rgba(14,165,233,0.35)",
    dropdownSelectedColor: "#0ea5e9",
  },

  // ── MATCHA LATTE ────────────────────────────────────────────────────────
  {
    id: "matchalatte",
    name: "Matcha Latte",
    emoji: "",
    pageBg: "#f7fee7",
    pageBgGradient:
      "linear-gradient(135deg,#f7fee7 0%,#d9f99d 50%,#bef264 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(101,163,13,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(132,204,22,0.1),transparent)",
    gridLineColor: "rgba(101,163,13,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(132,204,22,0.15),rgba(101,163,13,0.05),transparent)",
      "radial-gradient(circle,rgba(163,230,53,0.12),rgba(132,204,22,0.04),transparent)",
      "radial-gradient(circle,rgba(101,163,13,0.1),rgba(77,124,15,0.04),transparent)",
      "radial-gradient(circle,rgba(132,204,22,0.12),rgba(101,163,13,0.04),transparent)",
      "radial-gradient(circle,rgba(190,242,100,0.1),rgba(163,230,53,0.04),transparent)",
    ],
    headingColor: "#1a2e05",
    accentGradient:
      "linear-gradient(135deg,#65a30d 0%,#84cc16 50%,#4d7c0f 100%)",
    bodyColor: "#3f6212",
    mutedColor: "#4d7c0f",
    accentColor: "#65a30d",
    chipBorder: "rgba(101,163,13,0.35)",
    chipBg: "rgba(101,163,13,0.08)",
    chipColor: "#4d7c0f",
    cardBg: "rgba(247,254,231,0.6)",
    cardBorder: "rgba(101,163,13,0.18)",
    cardTitleColor: "#1a2e05",
    cardDescColor: "#3f6212",
    heroGlow:
      "radial-gradient(circle,rgba(101,163,13,0.2) 0%,rgba(77,124,15,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(101,163,13,0.3)",
    heroBtnBg: "rgba(101,163,13,0.07)",
    heroBtnColor: "#3f6212",
    bubbleBg: "rgba(247,254,231,0.8)",
    bubbleBorder: "rgba(101,163,13,0.38)",
    bubbleColor: "#65a30d",
    logoGlow: "drop-shadow(0 0 24px rgba(101,163,13,0.5))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(101,163,13,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(101,163,13,0.1) 0%,rgba(132,204,22,0.1) 50%,rgba(101,163,13,0.06) 100%)",
    ctaContainerBorder: "rgba(101,163,13,0.2)",
    ctaHeadingColor: "#1a2e05",
    ctaBodyColor: "#3f6212",
    footerBorder: "rgba(101,163,13,0.12)",
    footerTextColor: "#3f6212",
    footerTaglineColor: "#4d7c0f",
    scrolledBg: "rgba(247,254,231,0.93)",
    scrolledBorder: "rgba(101,163,13,0.15)",
    logoIconGradient: "linear-gradient(135deg,#4d7c0f,#84cc16)",
    logoTextColor: "#1a2e05",
    btnBorder: "rgba(101,163,13,0.3)",
    btnBg: "rgba(101,163,13,0.07)",
    btnColor: "#65a30d",
    ctaGradient: "linear-gradient(135deg,#4d7c0f,#65a30d)",
    ctaShadow: "0 0 20px rgba(101,163,13,0.35)",
    dropdownBg: "rgba(247,254,231,0.98)",
    dropdownBorder: "rgba(101,163,13,0.18)",
    dropdownItemColor: "#4d7c0f",
    dropdownSelectedBg: "rgba(101,163,13,0.12)",
    dropdownSelectedBorder: "rgba(101,163,13,0.35)",
    dropdownSelectedColor: "#65a30d",
  },

  // ── SUNSET BLOSSOM ────────────────────────────────────────────────────────
  {
    id: "sunsetblossom",
    name: "Autumn",
    emoji: "🍂",
    pageBg: "#fff7ed",
    pageBgGradient:
      "linear-gradient(135deg,#fff7ed 0%,#ffedd5 50%,#fed7aa 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(249,115,22,0.1),transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%,rgba(251,146,60,0.1),transparent)",
    gridLineColor: "rgba(249,115,22,0.22)",
    orbColors: [
      "radial-gradient(circle,rgba(249,115,22,0.15),rgba(234,88,12,0.05),transparent)",
      "radial-gradient(circle,rgba(251,146,60,0.12),rgba(249,115,22,0.04),transparent)",
      "radial-gradient(circle,rgba(234,88,12,0.1),rgba(194,65,12,0.04),transparent)",
      "radial-gradient(circle,rgba(244,114,182,0.12),rgba(219,39,119,0.04),transparent)",
      "radial-gradient(circle,rgba(253,186,116,0.1),rgba(251,146,60,0.04),transparent)",
    ],
    headingColor: "#431407",
    accentGradient:
      "linear-gradient(135deg,#ea580c 0%,#f97316 50%,#db2777 100%)",
    bodyColor: "#9a3412",
    mutedColor: "#c2410c",
    accentColor: "#f97316",
    chipBorder: "rgba(249,115,22,0.35)",
    chipBg: "rgba(249,115,22,0.08)",
    chipColor: "#c2410c",
    cardBg: "rgba(255,247,237,0.6)",
    cardBorder: "rgba(249,115,22,0.18)",
    cardTitleColor: "#431407",
    cardDescColor: "#9a3412",
    heroGlow:
      "radial-gradient(circle,rgba(249,115,22,0.2) 0%,rgba(234,88,12,0.1) 50%,transparent 70%)",
    heroBtnBorder: "rgba(249,115,22,0.3)",
    heroBtnBg: "rgba(249,115,22,0.07)",
    heroBtnColor: "#9a3412",
    bubbleBg: "rgba(255,255,255,0.9)",
    bubbleBorder: "rgba(249,115,22,0.38)",
    bubbleColor: "#f97316",
    logoGlow: "drop-shadow(0 0 24px rgba(249,115,22,0.5))",
    mascotGlow: "drop-shadow(0 20px 60px rgba(249,115,22,0.28))",
    ctaContainerBg:
      "linear-gradient(135deg,rgba(249,115,22,0.1) 0%,rgba(251,146,60,0.1) 50%,rgba(249,115,22,0.06) 100%)",
    ctaContainerBorder: "rgba(249,115,22,0.2)",
    ctaHeadingColor: "#431407",
    ctaBodyColor: "#9a3412",
    footerBorder: "rgba(249,115,22,0.12)",
    footerTextColor: "#9a3412",
    footerTaglineColor: "#c2410c",
    scrolledBg: "rgba(255,247,237,0.93)",
    scrolledBorder: "rgba(249,115,22,0.15)",
    logoIconGradient: "linear-gradient(135deg,#c2410c,#f97316)",
    logoTextColor: "#431407",
    btnBorder: "rgba(249,115,22,0.3)",
    btnBg: "rgba(249,115,22,0.07)",
    btnColor: "#f97316",
    ctaGradient: "linear-gradient(135deg,#c2410c,#ea580c)",
    ctaShadow: "0 0 20px rgba(249,115,22,0.35)",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(249,115,22,0.18)",
    dropdownItemColor: "#c2410c",
    dropdownSelectedBg: "rgba(249,115,22,0.12)",
    dropdownSelectedBorder: "rgba(249,115,22,0.35)",
    dropdownSelectedColor: "#ea580c",
  },
  // ── FROZEN ICE ────────────────────────────────────────────────────────────
  {
    id: "frozenice",
    name: "Frozen Ice",
    emoji: "❄️",
    pageBg: "#f0f8ff",
    pageBgGradient:
      "linear-gradient(135deg, #f0f8ff 0%, #e0f2fe 50%, #ffffff 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(186,230,253,0.4), transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(125,211,252,0.3), transparent)",
    gridLineColor: "rgba(186,230,253,0.5)",
    orbColors: [
      "radial-gradient(circle, rgba(186,230,253,0.6), rgba(186,230,253,0.1), transparent)",
      "radial-gradient(circle, rgba(224,242,254,0.7), rgba(224,242,254,0.1), transparent)",
      "radial-gradient(circle, rgba(125,211,252,0.4), rgba(125,211,252,0.1), transparent)",
      "radial-gradient(circle, rgba(255,255,255,0.6), rgba(255,255,255,0.1), transparent)",
      "radial-gradient(circle, rgba(186,230,253,0.5), rgba(186,230,253,0.1), transparent)",
    ],
    headingColor: "#0284c7",
    accentGradient:
      "linear-gradient(135deg, #38bdf8 0%, #bae6fd 50%, #0ea5e9 100%)",
    bodyColor: "#0369a1",
    mutedColor: "#0ea5e9",
    accentColor: "#38bdf8",
    chipBorder: "rgba(186,230,253,0.7)",
    chipBg: "rgba(240,248,255,0.85)",
    chipColor: "#0284c7",
    cardBg: "rgba(255,255,255,0.9)",
    cardBorder: "rgba(186,230,253,0.8)",
    cardTitleColor: "#0369a1",
    cardDescColor: "#0ea5e9",
    heroGlow:
      "radial-gradient(circle, rgba(186,230,253,0.6) 0%, rgba(224,242,254,0.4) 50%, transparent 70%)",
    heroBtnBorder: "rgba(186,230,253,0.8)",
    heroBtnBg: "rgba(255,255,255,0.95)",
    heroBtnColor: "#0369a1",
    bubbleBg: "rgba(240,248,255,0.95)",
    bubbleBorder: "rgba(186,230,253,0.7)",
    bubbleColor: "#0284c7",
    logoGlow: "drop-shadow(0 0 25px rgba(186,230,253,0.8))",
    mascotGlow: "drop-shadow(0 15px 45px rgba(125,211,252,0.6))",
    ctaContainerBg:
      "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,248,255,0.8) 50%, rgba(224,242,254,0.9) 100%)",
    ctaContainerBorder: "rgba(186,230,253,0.6)",
    ctaHeadingColor: "#0369a1",
    ctaBodyColor: "#0ea5e9",
    footerBorder: "rgba(186,230,253,0.5)",
    footerTextColor: "#0284c7",
    footerTaglineColor: "#0c4a6e",
    scrolledBg: "rgba(255,255,255,0.92)",
    scrolledBorder: "rgba(186,230,253,0.7)",
    logoIconGradient: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
    logoTextColor: "#0369a1",
    btnBorder: "rgba(186,230,253,0.6)",
    btnBg: "rgba(240,248,255,0.9)",
    btnColor: "#0284c7",
    dropdownSelectedBg: "rgba(240,248,255,0.95)",
    dropdownSelectedBorder: "rgba(186,230,253,0.8)",
    dropdownSelectedColor: "#0369a1",
    dropdownItemColor: "#38bdf8",
    ctaGradient: "linear-gradient(135deg, #7dd3fc 0%, #38bdf8 100%)",
    ctaShadow: "0 8px 30px rgba(186,230,253,0.6)",
    dropdownBg: "rgba(255,255,255,0.99)",
    dropdownBorder: "rgba(186,230,253,0.5)",
  },

  // ── SHINY GREEN ─────────────────────────────────────────────────────────────
  {
    id: "shinygreen",
    name: "Shiny Green",
    emoji: "💎",
    pageBg: "#022c22",
    pageBgGradient:
      "radial-gradient(ellipse at 50% -20%, #10b981 0%, #064e3b 40%, #022c22 100%)",
    pageTopGlow:
      "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(52,211,153,0.4), transparent)",
    pageBottomGlow:
      "radial-gradient(ellipse 80% 50% at 80% 100%, rgba(16,185,129,0.3), transparent)",
    gridLineColor: "rgba(16,185,129,0.4)",
    orbColors: [
      "radial-gradient(circle, rgba(16,185,129,0.5), rgba(16,185,129,0.1), transparent)",
      "radial-gradient(circle, rgba(52,211,153,0.6), rgba(52,211,153,0.1), transparent)",
      "radial-gradient(circle, rgba(0,255,170,0.4), rgba(4,120,87,0.1), transparent)",
      "radial-gradient(circle, rgba(167,243,208,0.3), rgba(16,185,129,0.05), transparent)",
      "radial-gradient(circle, rgba(110,231,183,0.4), rgba(5,150,105,0.1), transparent)",
    ],
    headingColor: "#ffffff",
    accentGradient:
      "linear-gradient(135deg, #a7f3d0 0%, #34d399 50%, #059669 100%)",
    bodyColor: "#a7f3d0",
    mutedColor: "#6ee7b7",
    accentColor: "#34d399",
    chipBorder: "rgba(52,211,153,0.8)",
    chipBg: "rgba(4,120,87,0.4)",
    chipColor: "#a7f3d0",
    cardBg:
      "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(4,120,87,0.4) 100%)",
    cardBorder: "rgba(52,211,153,0.6)",
    cardTitleColor: "#ffffff",
    cardDescColor: "#a7f3d0",
    heroGlow:
      "radial-gradient(circle, rgba(52,211,153,0.8) 0%, rgba(16,185,129,0.4) 40%, transparent 70%)",
    heroBtnBorder: "rgba(110,231,183,0.9)",
    heroBtnBg:
      "linear-gradient(135deg, rgba(16,185,129,0.8), rgba(4,120,87,0.9))",
    heroBtnColor: "#ffffff",
    bubbleBg: "rgba(6,78,59,0.9)",
    bubbleBorder: "rgba(52,211,153,0.8)",
    bubbleColor: "#a7f3d0",
    logoGlow: "drop-shadow(0 0 30px rgba(52,211,153,1))",
    mascotGlow: "drop-shadow(0 20px 50px rgba(16,185,129,0.8))",
    ctaContainerBg:
      "linear-gradient(135deg, rgba(16,185,129,0.3) 0%, rgba(4,120,87,0.5) 100%)",
    ctaContainerBorder: "rgba(52,211,153,0.7)",
    ctaHeadingColor: "#ffffff",
    ctaBodyColor: "#a7f3d0",
    footerBorder: "rgba(16,185,129,0.3)",
    footerTextColor: "#6ee7b7",
    footerTaglineColor: "#34d399",
    scrolledBg: "rgba(2,44,34,0.95)",
    scrolledBorder: "rgba(52,211,153,0.5)",
    logoIconGradient: "linear-gradient(135deg, #a7f3d0, #10b981)",
    logoTextColor: "#ffffff",
    btnBorder: "rgba(52,211,153,0.6)",
    btnBg: "rgba(4,120,87,0.6)",
    btnColor: "#a7f3d0",
    dropdownSelectedBg: "rgba(16,185,129,0.2)",
    dropdownSelectedBorder: "rgba(52,211,153,0.8)",
    dropdownSelectedColor: "#ffffff",
    dropdownItemColor: "#a7f3d0",
    ctaGradient: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
    ctaShadow: "0 10px 40px rgba(16,185,129,0.8)",
    dropdownBg: "rgba(2,44,34,0.98)",
    dropdownBorder: "rgba(16,185,129,0.5)",
  },
];

const THEME_KEY = "webswap-nav-theme-v2";

function initTheme(): NavThemeId {
  try {
    return (localStorage.getItem(THEME_KEY) as NavThemeId) || "app";
  } catch {
    return "app";
  }
}

interface NavThemeCtx {
  theme: NavThemeTokens;
  themeId: NavThemeId;
  setThemeId: (id: NavThemeId) => void;
}

const Ctx = createContext<NavThemeCtx>({
  theme: NAV_THEMES[1],
  themeId: "app",
  setThemeId: () => {},
});

export function useNavTheme() {
  return useContext(Ctx);
}

export function NavThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<NavThemeId>(initTheme);

  const setThemeId = (id: NavThemeId) => {
    setThemeIdState(id);
    try {
      localStorage.setItem(THEME_KEY, id);
    } catch {}
  };

  const theme = NAV_THEMES.find((t) => t.id === themeId) ?? NAV_THEMES[1];

  return (
    <Ctx.Provider value={{ theme, themeId, setThemeId }}>
      <style>
        {`
     :root {
       --theme-bg: ${theme.pageBg};
       --theme-bg-gradient: ${theme.pageBgGradient};
       --theme-card-bg: ${theme.cardBg};
       --theme-card-border: ${theme.cardBorder};
       --theme-text-heading: ${theme.headingColor};
       --theme-text-body: ${theme.bodyColor};
       --theme-text-muted: ${theme.mutedColor};
       --theme-accent-gradient: ${theme.accentGradient};
     }
     /* Inject overrides for some core components when inside webswap desktop/mobile */
     .theme-adaptive .bg-white, .theme-adaptive .bg-slate-50, .theme-adaptive .bg-emerald-50, .theme-adaptive .bg-sky-50, .theme-adaptive .bg-white\\/80, .theme-adaptive .bg-white\\/90, .theme-adaptive .bg-white\\/50 {
         background-color: var(--theme-card-bg) !important;
         border-color: var(--theme-card-border) !important;
     }
     .theme-adaptive .text-slate-800, .theme-adaptive .text-emerald-900, .theme-adaptive .text-slate-900, .theme-adaptive .text-emerald-950 {
         color: var(--theme-text-heading) !important;
     }
     .theme-adaptive .text-slate-500, .theme-adaptive .text-slate-600, .theme-adaptive .text-emerald-700, .theme-adaptive .text-slate-400 {
         color: var(--theme-text-body) !important;
     }
     .theme-adaptive .border-slate-100, .theme-adaptive .border-emerald-100 {
         border-color: var(--theme-card-border) !important;
     }
    `}
      </style>
      {children}
    </Ctx.Provider>
  );
}
