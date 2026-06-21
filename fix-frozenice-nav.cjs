const fs = require('fs');
let code = fs.readFileSync('src/app/nav-theme-context.tsx', 'utf-8');

const frozenIceTheme = `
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
   dropdownBg: "rgba(255,255,255,0.99)",
   dropdownBorder: "rgba(186,230,253,0.5)",
  },
`;

code = code.replace(
  '};\\n];',
  '};\\n' + frozenIceTheme + '\\n];'
);

code = code.replace(
  'dropdownSelectedColor: "#ea580c",\n  },\n];',
  'dropdownSelectedColor: "#ea580c",\n  },\n' + frozenIceTheme + '\n];'
);

code = code.replace(
  /dropdownSelectedColor: "#ea580c",\r?\n  \},\r?\n\];/g,
  'dropdownSelectedColor: "#ea580c",\n  },\n' + frozenIceTheme + '\n];'
);

fs.writeFileSync('src/app/nav-theme-context.tsx', code);
