const fs = require('fs');
let code = fs.readFileSync('src/app/nav-theme-context.tsx', 'utf-8');

// I will just use regex to cleanly fix the top interface and move the theme to the bottom.

// It looks like `orbColors: [string, string, string, string, string];` was originally there.
// The code right now has `orbColors: [string, string, string, string, string \n { ... }];`

// Let's just find the part that should be `orbColors: [string, string, string, string, string];`
// and extract the frozenIceTheme to the bottom.

const originalInterfaceEnd = ` orbColors: [string, string, string, string, string];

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
 logoGlow: string;    // custom shadow string
 mascotGlow: string;  // custom shadow string

 // ── CTA & FOOTER ─────────────────────────
 ctaContainerBg: string; // sometimes gradient
 ctaContainerBorder: string;
 ctaHeadingColor: string;
 ctaBodyColor: string;
 footerBorder: string;
 footerTextColor: string;
 footerTaglineColor: string;

 // ── STATE CHANGES ─────────────────────────
 scrolledBg: string;
 scrolledBorder: string;
 logoIconGradient: string; // gradient stops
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
}`;

const frozenIceThemeRaw = `
 // ── FROZEN ICE ────────────────────────────────────────────────────────────
 {
  id: "frozenice", name: "Frozen Ice", emoji: "❄️",
  pageBg: "#f0f8ff",
  pageBgGradient: "linear-gradient(135deg, #f0f8ff 0%, #e0f2fe 50%, #ffffff 100%)",
  pageTopGlow: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(186,230,253,0.4), transparent)",
  pageBottomGlow: "radial-gradient(ellipse 60% 40% at 80% 100%, rgba(125,211,252,0.3), transparent)",
  gridLineColor: "rgba(186,230,253,0.5)",
  orbColors: [
   "radial-gradient(circle, rgba(186,230,253,0.6), rgba(186,230,253,0.1), transparent)",
   "radial-gradient(circle, rgba(224,242,254,0.7), rgba(224,242,254,0.1), transparent)",
   "radial-gradient(circle, rgba(125,211,252,0.4), rgba(125,211,252,0.1), transparent)",
   "radial-gradient(circle, rgba(255,255,255,0.6), rgba(255,255,255,0.1), transparent)",
   "radial-gradient(circle, rgba(186,230,253,0.5), rgba(186,230,253,0.1), transparent)",
  ],
  headingColor: "#0284c7",
  accentGradient: "linear-gradient(135deg, #38bdf8 0%, #bae6fd 50%, #0ea5e9 100%)",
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
  heroGlow: "radial-gradient(circle, rgba(186,230,253,0.6) 0%, rgba(224,242,254,0.4) 50%, transparent 70%)",
  heroBtnBorder: "rgba(186,230,253,0.8)",
  heroBtnBg: "rgba(255,255,255,0.95)",
  heroBtnColor: "#0369a1",
  bubbleBg: "rgba(240,248,255,0.95)",
  bubbleBorder: "rgba(186,230,253,0.7)",
  bubbleColor: "#0284c7",
  logoGlow: "drop-shadow(0 0 25px rgba(186,230,253,0.8))",
  mascotGlow: "drop-shadow(0 15px 45px rgba(125,211,252,0.6))",
  ctaContainerBg: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(240,248,255,0.8) 50%, rgba(224,242,254,0.9) 100%)",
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
 }`;

const matchStart = code.indexOf('orbColors: [string, string, string, string, string');
const matchEnd = code.indexOf('];', matchStart + 50); // The `];` we injected originally which is from the interface's array of NavTheme

// Actually, I can just restore it using regex.
const badBlockStart = code.indexOf('orbColors: [string, string, string, string, string');
// find the first headingColor inside badBlock
const headingColorIdx = code.indexOf('headingColor: "#0284c7",', badBlockStart);
const badBlockEnd = code.indexOf('ctaShadow: "0 8px 30px rgba(186,230,253,0.6)",\n }', badBlockStart) + 'ctaShadow: "0 8px 30px rgba(186,230,253,0.6)",\n }'.length;

const badBlock = code.substring(badBlockStart, badBlockEnd);

code = code.replace(badBlock, originalInterfaceEnd);

fs.writeFileSync('src/app/nav-theme-context.tsx', code);
