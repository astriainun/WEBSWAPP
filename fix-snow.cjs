const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

code = code.replace(
  `{isY2K ? <Sparkles size={48} className="text-white/40" /> : <Heart size={48} className={isFrozenIce ? "text-sky-800/20" : isSoftLilac ? "text-purple-900/40" : isCutePink ? "text-pink-900/40" : isAutumn ? "text-orange-900/40" : "text-emerald-800/40"} />}`,
  `{isFrozenIce ? <Snowflake size={48} className="text-sky-800/20" /> : isY2K ? <Sparkles size={48} className="text-white/40" /> : <Heart size={48} className={isSoftLilac ? "text-purple-900/40" : isCutePink ? "text-pink-900/40" : isAutumn ? "text-orange-900/40" : "text-emerald-800/40"} />}`
);

code = code.replace(
  `{isY2K ? <Sparkles size={36} className="text-white/40" /> : <Leaf size={36} className={isFrozenIce ? "text-sky-800/15" : isSoftLilac ? "text-purple-900/30" : isCutePink ? "text-pink-900/30" : isAutumn ? "text-orange-900/30" : "text-teal-900/30"} />}`,
  `{isFrozenIce ? <Snowflake size={36} className="text-sky-800/15" /> : isY2K ? <Sparkles size={36} className="text-white/40" /> : <Leaf size={36} className={isSoftLilac ? "text-purple-900/30" : isCutePink ? "text-pink-900/30" : isAutumn ? "text-orange-900/30" : "text-teal-900/30"} />}`
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
