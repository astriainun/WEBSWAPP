const fs = require('fs');
let code = fs.readFileSync('src/app/nav-theme-context.tsx', 'utf-8');

const before = code.substring(0, code.indexOf('export interface NavThemeTokens {'));
let afterIndex = code.indexOf('export const NAV_THEMES: NavThemeTokens[] = [');
if(afterIndex === -1) {
    // maybe it's just const NAV_THEMES
    afterIndex = code.indexOf('export const NAV_THEMES');
}
const after = code.substring(afterIndex);

const newInterface = `export interface NavThemeTokens {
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

`;

code = before + newInterface + after;

fs.writeFileSync('src/app/nav-theme-context.tsx', code);
