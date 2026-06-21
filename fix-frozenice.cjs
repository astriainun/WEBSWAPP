const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

const frozenSvg = `(
<svg width={size * 2} height={size * 2} viewBox="0 0 100 100" fill="none" style={{ filter: "drop-shadow(0px 10px 15px rgba(186,230,253,0.5))" }}>
 <defs>
  <radialGradient id={\`snow--\${id}\`} cx="50%" cy="50%" r="50%">
   <stop offset="0%" stopColor="#ffffff" />
   <stop offset="60%" stopColor="#e0f2fe" />
   <stop offset="100%" stopColor="#bae6fd" />
  </radialGradient>
 </defs>
 <g filter="drop-shadow(0px 2px 4px rgba(56,189,248,0.4))">
  <path d="M50 10 L55 35 L80 40 L55 45 L50 70 L45 45 L20 40 L45 35 Z" fill={\`url(#snow--\${id})\`} stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
  <path d="M30 20 L45 40 L65 25 L55 45 L75 65 L55 55 L35 75 L45 55 Z" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1" strokeLinejoin="round" opacity="0.8" />
  <circle cx="50" cy="45" r="5" fill="#ffffff" />
 </g>
</svg>
)`;

const frozenSmallSvg = `(
<svg width={20 + i * 4} height={20 + i * 4} viewBox="0 0 100 100" fill="none" className="drop-shadow-sm">
 <defs>
  <radialGradient id={\`snow-sm-\${i}\`} cx="50%" cy="50%" r="50%">
   <stop offset="0%" stopColor="#ffffff" />
   <stop offset="60%" stopColor="#e0f2fe" />
   <stop offset="100%" stopColor="#bae6fd" />
  </radialGradient>
 </defs>
 <path d="M50 10 L55 35 L80 40 L55 45 L50 70 L45 45 L20 40 L45 35 Z" fill={\`url(#snow-sm-\${i})\`} stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
 <path d="M30 20 L45 40 L65 25 L55 45 L75 65 L55 55 L35 75 L45 55 Z" fill="#ffffff" stroke="#7dd3fc" strokeWidth="1" strokeLinejoin="round" opacity="0.8" />
</svg>
)`;

const snowflakeIcon = `<Snowflake size={20 + i * 4} className="text-sky-300 drop-shadow-sm" />`;

code = code.replace(
  `const isSoftLilac = themeId === "softlilac";`,
  `const isSoftLilac = themeId === "softlilac";\n const isFrozenIce = themeId === "frozenice";`
);

code = code.replace(
  `{isY2K || isCutePink || isSoftLilac ? (`,
  `{isY2K || isCutePink || isSoftLilac || isFrozenIce ? (`
);

code = code.replace(
  `{isSoftLilac ? ["🪻", "✨", "💜", "🫧", "🌸"][id % 5] : isCutePink ? (`,
  `{isFrozenIce ? (\n` + frozenSvg + `\n) : isSoftLilac ? ["🪻", "✨", "💜", "🫧", "🌸"][id % 5] : isCutePink ? (`
);

// Fall leaf filter
code = code.replace(
  `filter: isSoftLilac ? [`,
  `filter: isFrozenIce ? [
        "hue-rotate(-20deg) saturate(0.5) brightness(1.5) drop-shadow(0 0 8px rgba(186,230,253,0.8)) drop-shadow(0 0 15px rgba(224,242,254,0.4))",
        "hue-rotate(-20deg) saturate(0.5) brightness(1.7) drop-shadow(0 0 16px rgba(186,230,253,1.0)) drop-shadow(0 0 30px rgba(224,242,254,0.7))",
        "hue-rotate(-20deg) saturate(0.5) brightness(1.5) drop-shadow(0 0 8px rgba(186,230,253,0.8)) drop-shadow(0 0 15px rgba(224,242,254,0.4))"
       ] : isSoftLilac ? [`
);

// GlassBackgroundElements trees and floating leaves
code = code.replace(
  `isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#a855f7] border-[#faf5ff] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(126,34,206,0.3),0_15px_30px_rgba(126,34,206,0.3)]"`,
  `isFrozenIce ? "bg-gradient-to-br from-[#ffffff] to-[#bae6fd] border-[#ffffff] shadow-[inset_0_15px_40px_rgba(255,255,255,0.9),inset_0_-15px_30px_rgba(186,230,253,0.4),0_15px_30px_rgba(186,230,253,0.4)]" : isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#a855f7] border-[#faf5ff] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(126,34,206,0.3),0_15px_30px_rgba(126,34,206,0.3)]"`
);

code = code.replace(
  `isSoftLilac ? "text-purple-900/40"`,
  `isFrozenIce ? "text-sky-800/20" : isSoftLilac ? "text-purple-900/40"`
);

code = code.replace(
  `isSoftLilac ? "bg-gradient-to-r from-purple-300 to-purple-500 border-purple-600/30"`,
  `isFrozenIce ? "bg-gradient-to-r from-[#e0f2fe] to-[#bae6fd] border-sky-300/30" : isSoftLilac ? "bg-gradient-to-r from-purple-300 to-purple-500 border-purple-600/30"`
);

code = code.replace(
  `isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#c084fc] border-[#faf5ff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(126,34,206,0.3),0_15px_25px_rgba(126,34,206,0.2)]"`,
  `isFrozenIce ? "bg-gradient-to-br from-[#ffffff] to-[#7dd3fc] border-[#ffffff] shadow-[inset_0_10px_30px_rgba(255,255,255,0.9),inset_0_-10px_25px_rgba(186,230,253,0.4),0_15px_25px_rgba(186,230,253,0.3)]" : isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#c084fc] border-[#faf5ff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(126,34,206,0.3),0_15px_25px_rgba(126,34,206,0.2)]"`
);

code = code.replace(
  `isSoftLilac ? "text-purple-900/30"`,
  `isFrozenIce ? "text-sky-800/15" : isSoftLilac ? "text-purple-900/30"`
);

code = code.replace(
  `isSoftLilac ? (i % 2 === 0 ? "text-purple-400" : "text-fuchsia-400")`,
  `isFrozenIce ? (i % 2 === 0 ? "text-sky-300" : "text-blue-300") : isSoftLilac ? (i % 2 === 0 ? "text-purple-400" : "text-fuchsia-400")`
);

code = code.replace(
  `isSoftLilac ? "from-white to-purple-100 border-purple-100 p-4 rounded-full"`,
  `isFrozenIce ? "from-white to-sky-50 border-sky-100 p-4 rounded-full" : isSoftLilac ? "from-white to-purple-100 border-purple-100 p-4 rounded-full"`
);

code = code.replace(
  `isSoftLilac ? "text-purple-400" : isAutumn`,
  `isFrozenIce ? "text-sky-300" : isSoftLilac ? "text-purple-400" : isAutumn`
);

// We need to import Snowflake icon. I'll add the import using another script later if it's missing, but let's check first. Let's just use Sparkles and Leaf for now, or use frozenSmallSvg.
code = code.replace(
  `{isCutePink ? (`,
  `{isFrozenIce ? (\n` + frozenSmallSvg + `\n) : isCutePink ? (`
);

code = code.replace(
  `isSoftLilac ? "from-white to-fuchsia-100 border-fuchsia-100 p-3 rounded-full"`,
  `isFrozenIce ? "from-white to-blue-50 border-blue-100 p-3 rounded-full" : isSoftLilac ? "from-white to-fuchsia-100 border-fuchsia-100 p-3 rounded-full"`
);

code = code.replace(
  `isSoftLilac ? <Sparkles size={20 + i * 4} className="text-purple-400 drop-shadow-sm" />`,
  `isFrozenIce ? (\n` + frozenSmallSvg + `\n) : isSoftLilac ? <Sparkles size={20 + i * 4} className="text-purple-400 drop-shadow-sm" />`
);


if(code.indexOf('import {') !== -1) {
    if(!code.includes('Snowflake')) {
        code = code.replace('import {', 'import { Snowflake, ');
    }
}

fs.writeFileSync('src/app/components/landing-page.tsx', code);
