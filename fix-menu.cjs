const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

const webswapMenuThemeSection = `      {/* SECTION TEMA */}
      <div className="mb-4">
       <div className="flex items-center gap-3 mb-3 px-1 text-left">
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)", color: "white" }}>
         <Palette size={15} />
        </div>
        <div className="flex-1 truncate" style={{ fontSize: 13, fontWeight: 700, color: theme.headingColor }}>{t("themeTab")}</div>
       </div>
       <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto pr-1 custom-scrollbar">
        {[...NAV_THEMES].sort((a, b) => a.name.localeCompare(b.name)).map((t) => (
         <button
          key={t.id}
          onClick={() => { setThemeId(t.id as NavThemeId); }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all border text-left"
          style={{
           background: themeId === t.id ? theme.dropdownSelectedBg : "rgba(255,255,255,0.02)",
           borderColor: themeId === t.id ? theme.dropdownSelectedBorder : "transparent",
           color: themeId === t.id ? theme.dropdownSelectedColor : theme.dropdownItemColor,
           fontSize: 13,
           fontWeight: themeId === t.id ? 700 : 600,
          }}
         >
          <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)" }}>
           <span style={{ fontSize: 16 }}>{t.emoji}</span>
          </div>
          <div className="flex-1 truncate">{t.name}</div>
          {themeId === t.id && <Check size={14} className="flex-shrink-0" style={{ color: theme.accentColor }} />}
         </button>
        ))}
       </div>
      </div>

      {/* HORIZONTAL SEPARATOR */}
      <div className="h-px w-full my-3.5 opacity-20" style={{ backgroundColor: theme.btnBorder }}></div>`;

code = code.replace(webswapMenuThemeSection, '');

const themePickerCode = `
function ThemePickerCute() {
 const { theme, themeId, setThemeId } = useNavTheme();
 const [isOpen, setIsOpen] = useState(false);
 const [hoverTheme, setHoverTheme] = useState<string | null>(null);

 // Mouse position for flashlight
 const [cursor, setCursor] = useState({ x: 50, y: 50 });
 
 useEffect(() => {
  if (!isOpen) return;
  const move = (e: MouseEvent) => {
   setCursor({ x: (e.clientX / window.innerWidth) * 100, y: (e.clientY / window.innerHeight) * 100 });
  };
  window.addEventListener('mousemove', move);
  return () => window.removeEventListener('mousemove', move);
 }, [isOpen]);

 const currentThemeData = NAV_THEMES.find(t => t.id === themeId);

 return (
  <>
   <motion.button
    whileHover={{ scale: 1.05, translateY: -1 }}
    whileTap={{ scale: 0.96 }}
    onClick={() => setIsOpen(true)}
    className="flex items-center justify-center p-2 rounded-full border shadow-[0_4px_12px_rgba(0,0,0,0.12)] transition-all bg-opacity-80 backdrop-blur-md"
    style={{ borderColor: theme.btnBorder, background: theme.btnBg, color: theme.btnColor, width: 54, height: 54 }}
    title="Choose Theme"
   >
    <div className="relative w-full h-full flex items-center justify-center rounded-xl shadow-[inset_0_1px_4px_rgba(255,255,255,0.4),0_4px_10px_rgba(0,0,0,0.25)] border border-white/20 bg-gradient-to-br from-indigo-100 to-indigo-300">
      <span style={{ fontSize: 22, textShadow: "0 2px 4px rgba(0,0,0,0.2)" }}>{currentThemeData?.emoji || "✨"}</span>
    </div>
   </motion.button>

   <AnimatePresence>
    {isOpen && (
     <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden"
      style={{
       background: "rgba(0,0,0,0.85)",
       backdropFilter: "blur(20px)",
      }}
     >
      {/* Senter Cahaya (Flashlight Spotlight) */}
      <div 
        className="pointer-events-none absolute inset-0 z-0"
        style={{
         background: \`radial-gradient(circle 350px at \${cursor.x}% \${cursor.y}%, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 40%, transparent 80%)\`,
         mixBlendMode: "screen"
        }}
      />
      
      {/* Preview Background shadow for selected/hovered theme */}
      <AnimatePresence>
       {hoverTheme && (
        <motion.div
         initial={{ opacity: 0, scale: 0.95 }}
         animate={{ opacity: 1, scale: 1 }}
         exit={{ opacity: 0, scale: 1.05 }}
         transition={{ duration: 0.4 }}
         className="absolute inset-0 z-0 pointer-events-none"
         style={{
          background: NAV_THEMES.find(t => t.id === hoverTheme)?.pageBgGradient || "transparent",
          opacity: 0.3,
          maskImage: \`radial-gradient(circle 400px at \${cursor.x}% \${cursor.y}%, black 20%, transparent 70%)\`,
          WebkitMaskImage: \`radial-gradient(circle 400px at \${cursor.x}% \${cursor.y}%, black 20%, transparent 70%)\`
         }}
        />
       )}
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center">
       <motion.button
         onClick={() => setIsOpen(false)}
         whileHover={{ scale: 1.1, rotate: 90 }}
         whileTap={{ scale: 0.9 }}
         className="absolute -top-16 right-4 sm:right-10 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 text-white border border-white/20 shadow-lg backdrop-blur-md"
       >
        <X size={24} />
       </motion.button>
       
       <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-white text-3xl sm:text-4xl font-extrabold mb-10 text-center flex items-center gap-3 drop-shadow-[0_4px_10px_rgba(255,255,255,0.3)]"
       >
        <Sparkles className="text-yellow-300 animate-pulse" size={32} />
        Magic Theme Picker
        <Sparkles className="text-yellow-300 animate-pulse" size={32} />
       </motion.h2>

       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 w-full justify-center">
        {[...NAV_THEMES].sort((a, b) => a.name.localeCompare(b.name)).map((t, i) => {
         const isActive = themeId === t.id;
         return (
          <motion.div
           key={t.id}
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: i * 0.04, type: "spring" }}
          >
           <motion.button
            onMouseEnter={() => setHoverTheme(t.id)}
            onMouseLeave={() => setHoverTheme(null)}
            onClick={() => {
             setThemeId(t.id as NavThemeId);
             setIsOpen(false);
            }}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            className={\`relative w-full flex flex-col items-center justify-center p-4 rounded-3xl border-2 shadow-[0_10px_30px_rgba(0,0,0,0.2)] overflow-hidden transition-colors duration-300 \${isActive ? 'border-yellow-300 z-10' : 'border-white/10'}\`}
            style={{ 
             background: t.cardBg,
             backdropFilter: "blur(10px)",
            }}
           >
            {/* The theme's gradient preview inside card */}
            <div 
             className="absolute inset-0 opacity-20 pointer-events-none" 
             style={{ background: t.pageBgGradient }} 
            />
            {isActive && (
             <motion.div layoutId="active-ring" className="absolute inset-0 border-4 border-yellow-300 rounded-3xl pointer-events-none" style={{ boxShadow: "0 0 20px rgba(253,224,71,0.6) inset, 0 0 20px rgba(253,224,71,0.6)" }} />
            )}
            
            <div className="text-4xl sm:text-5xl mb-3 drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)] filter transform transition-transform duration-300 group-hover:scale-110">
             {t.emoji}
            </div>
            
            <span 
             className="font-bold text-sm sm:text-base text-center leading-tight drop-shadow-md"
             style={{ color: t.headingColor }}
            >
             {t.name}
            </span>
            
            {isActive && (
              <span className="mt-2 text-[10px] uppercase font-black tracking-widest text-yellow-500 bg-yellow-100 px-2 py-0.5 rounded-full">Active</span>
            )}
           </motion.button>
          </motion.div>
         );
        })}
       </div>
      </div>
     </motion.div>
    )}
   </AnimatePresence>
  </>
 );
}
`;

code = code.replace(
  'function WebswapMenu({ ',
  themePickerCode + '\\nfunction WebswapMenu({ '
);

code = code.replace(
  '<WebswapMenu onShowLampiran={() => setShowLampiran(true)} onShowAbout={() => setShowAbout(true)} t={t} />',
  '<ThemePickerCute />\\n      <WebswapMenu onShowLampiran={() => setShowLampiran(true)} onShowAbout={() => setShowAbout(true)} t={t} />'
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
