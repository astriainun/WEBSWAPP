const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

// Declare isSoftLilac
code = code.replace(
  `const isAutumn = themeId === "sunsetblossom";\n const isCutePink = themeId === "cutepink";`,
  `const isAutumn = themeId === "sunsetblossom";\n const isCutePink = themeId === "cutepink";\n const isSoftLilac = themeId === "softlilac";`
);
code = code.replace(
  `const isY2K = themeId === "y2k";\n const isAutumn = themeId === "sunsetblossom";\n const isCutePink = themeId === "cutepink";`,
  `const isY2K = themeId === "y2k";\n const isAutumn = themeId === "sunsetblossom";\n const isCutePink = themeId === "cutepink";\n const isSoftLilac = themeId === "softlilac";`
);
// Sometimes it's without Y2K around
code = code.replace(
  `const isCutePink = themeId === "cutepink";\n const isY2K = themeId === "y2k";\n const isAutumn = themeId === "sunsetblossom";`,
  `const isCutePink = themeId === "cutepink";\n const isY2K = themeId === "y2k";\n const isAutumn = themeId === "sunsetblossom";\n const isSoftLilac = themeId === "softlilac";`
);

// Fall animation condition
code = code.replace(
  `{isY2K || isCutePink ? (`,
  `{isY2K || isCutePink || isSoftLilac ? (`
);

code = code.replace(
  `{isCutePink ? cutePinkEmojis[id % cutePinkEmojis.length] : (`,
  `{isSoftLilac ? ["🪻", "✨", "💜", "🫧", "🌸"][id % 5] : isCutePink ? cutePinkEmojis[id % cutePinkEmojis.length] : (`
);

// Fall leaf color
code = code.replace(
  `filter: isAutumn ? [`,
  `filter: isSoftLilac ? [
        "hue-rotate(60deg) saturate(1.5) brightness(1.2) drop-shadow(0 0 8px rgba(168,85,247,0.8)) drop-shadow(0 0 15px rgba(216,180,254,0.4))",
        "hue-rotate(60deg) saturate(1.5) brightness(1.4) drop-shadow(0 0 16px rgba(168,85,247,1.0)) drop-shadow(0 0 30px rgba(216,180,254,0.7))",
        "hue-rotate(60deg) saturate(1.5) brightness(1.2) drop-shadow(0 0 8px rgba(168,85,247,0.8)) drop-shadow(0 0 15px rgba(216,180,254,0.4))"
       ] : isAutumn ? [`
);

// GlassBackgroundElements trees and floating leaves
code = code.replace(
  `isCutePink ? "bg-gradient-to-br from-[#fbcfe8] to-[#f472b6] border-[#fdf2f8] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(190,24,93,0.3),0_15px_30px_rgba(190,24,93,0.2)]" : isY2K`,
  `isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#a855f7] border-[#faf5ff] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(126,34,206,0.3),0_15px_30px_rgba(126,34,206,0.3)]" : isCutePink ? "bg-gradient-to-br from-[#fbcfe8] to-[#f472b6] border-[#fdf2f8] shadow-[inset_0_15px_30px_rgba(255,255,255,0.6),inset_0_-15px_30px_rgba(190,24,93,0.3),0_15px_30px_rgba(190,24,93,0.2)]" : isY2K`
);

code = code.replace(
  `isCutePink ? "text-pink-900/40" : isAutumn`,
  `isSoftLilac ? "text-purple-900/40" : isCutePink ? "text-pink-900/40" : isAutumn`
);

code = code.replace(
  `isCutePink ? "bg-gradient-to-r from-pink-300 to-pink-500 border-pink-600/30" : isY2K`,
  `isSoftLilac ? "bg-gradient-to-r from-purple-300 to-purple-500 border-purple-600/30" : isCutePink ? "bg-gradient-to-r from-pink-300 to-pink-500 border-pink-600/30" : isY2K`
);

code = code.replace(
  `isCutePink ? "bg-gradient-to-br from-[#f9a8d4] to-[#f472b6] border-[#fce7f3] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(157,23,77,0.3),0_15px_25px_rgba(157,23,77,0.2)]" : isY2K`,
  `isSoftLilac ? "bg-gradient-to-br from-[#e9d5ff] to-[#c084fc] border-[#faf5ff] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(126,34,206,0.3),0_15px_25px_rgba(126,34,206,0.2)]" : isCutePink ? "bg-gradient-to-br from-[#f9a8d4] to-[#f472b6] border-[#fce7f3] shadow-[inset_0_10px_20px_rgba(255,255,255,0.6),inset_0_-10px_25px_rgba(157,23,77,0.3),0_15px_25px_rgba(157,23,77,0.2)]" : isY2K`
);

code = code.replace(
  `isCutePink ? "text-pink-900/30" : isAutumn`,
  `isSoftLilac ? "text-purple-900/30" : isCutePink ? "text-pink-900/30" : isAutumn`
);

code = code.replace(
  `isCutePink ? (i % 2 === 0 ? "text-pink-400" : "text-rose-400")`,
  `isSoftLilac ? (i % 2 === 0 ? "text-purple-400" : "text-fuchsia-400") : isCutePink ? (i % 2 === 0 ? "text-pink-400" : "text-rose-400")`
);

code = code.replace(
  `isCutePink ? "from-white to-pink-100 border-pink-100 p-4 rounded-full"`,
  `isSoftLilac ? "from-white to-purple-100 border-purple-100 p-4 rounded-full" : isCutePink ? "from-white to-pink-100 border-pink-100 p-4 rounded-full"`
);

code = code.replace(
  `isCutePink ? "text-pink-400" : isAutumn`,
  `isSoftLilac ? "text-purple-400" : isCutePink ? "text-pink-400" : isAutumn`
);

code = code.replace(
  `isCutePink ? "from-white to-rose-100 border-rose-100 p-3 rounded-full"`,
  `isSoftLilac ? "from-white to-fuchsia-100 border-fuchsia-100 p-3 rounded-full" : isCutePink ? "from-white to-rose-100 border-rose-100 p-3 rounded-full"`
);

code = code.replace(
  `isCutePink ? <Sparkles `,
  `isSoftLilac ? <Sparkles size={20 + i * 4} className="text-purple-400 drop-shadow-sm" /> : isCutePink ? <Sparkles `
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
