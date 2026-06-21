const fs = require('fs');
let s = fs.readFileSync('src/app/components/landing-page.tsx', 'utf8');

s = s.replace(
  'import { WelcomeTransition } from "./ui/welcome-transition";',
  'import { WelcomeTransition } from "./ui/welcome-transition";\nimport { SettingsModal } from "./pages/settings-modal";\nimport { Settings } from "lucide-react";'
);

s = s.replace(
  'const [showLampiran, setShowLampiran] = useState(false);',
  'const [showLampiran, setShowLampiran] = useState(false);\n const [showSettings, setShowSettings] = useState(false);'
);

s = s.replace(
  '       {/* Theme selector — leftmost */}\n       <ThemeSelector />',
  '       {/* Settings button */}\n       <motion.button\n        whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}\n        onClick={() => setShowSettings(true)}\n        className="flex items-center gap-1.5 px-3 py-2 rounded-full border"\n        style={{ borderColor: theme.btnBorder, background: theme.btnBg, color: theme.btnColor, fontSize: 13, fontWeight: 600 }}\n       >\n        <Settings size={13} /> <span className="hidden sm:inline">Pengaturan</span>\n       </motion.button>'
);

s = s.replace(
  '    {showLampiran && (',
  '    {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}\n   </AnimatePresence>\n   <AnimatePresence>\n    {showLampiran && ('
);

fs.writeFileSync('src/app/components/landing-page.tsx', s);
