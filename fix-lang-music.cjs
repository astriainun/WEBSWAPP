const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

// 1. Refactor FokusMusicModal
const oldMusicStart = code.indexOf('function FokusMusicModal({');
const oldMusicEnd = code.indexOf('function WebswapMenu({', oldMusicStart);

const newMusicModal = `function FokusMusicModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
 const { musicEnabled, setMusicEnabled, musicTrack, setMusicTrack, musicVolume, setMusicVolume } = useStore();
 const { theme } = useNavTheme();
 
 const currentTrack = MUSIC_TRACKS.find(t => t.url === musicTrack) || MUSIC_TRACKS[0];

 return (
  <AnimatePresence>
   {isOpen && (
    <motion.div
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     exit={{ opacity: 0 }}
     className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/40 backdrop-blur-md"
     onClick={onClose}
    >
     <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-sm rounded-[40px] p-8 shadow-[0_20px_50px_rgba(16,185,129,0.3)] relative overflow-hidden flex flex-col items-center border-[3px] border-emerald-200"
      style={{ background: "linear-gradient(135deg, #eaf6e6 0%, #d1f4cd 100%)" }}
     >
      
      {/* Vinyl Record */}
      <div className="relative w-48 h-48 mb-6 mt-4">
       {/* Frame shadow */}
       <div className="absolute inset-0 rounded-full bg-emerald-900/10 translate-y-3 blur-md" />
       
       {/* The Record */}
       <motion.div 
        animate={{ rotate: musicEnabled ? 360 : 0 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="relative w-full h-full rounded-full bg-teal-900 border-[8px] border-teal-800 flex items-center justify-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.1)] overflow-hidden"
       >
         {/* Record grooves */}
         <div className="absolute inset-2 border border-teal-700/50 rounded-full pointer-events-none" />
         <div className="absolute inset-6 border border-teal-700/50 rounded-full pointer-events-none" />
         <div className="absolute inset-10 border border-teal-700/50 rounded-full pointer-events-none" />
         
         {/* Center Label */}
         <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-300 to-lime-300 flex items-center justify-center border-2 border-teal-800 shadow-inner z-10 pointer-events-none text-emerald-800">
          <span className="text-2xl drop-shadow-md">{currentTrack.emoji}</span>
          {/* Spindle hole */}
          <div className="absolute w-3 h-3 bg-teal-900 rounded-full border border-teal-700" />
         </div>

         {/* Light reflection */}
         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4 rotate-45 pointer-events-none" />
       </motion.div>

       {/* Tonearm (Jarum jam) */}
       <motion.div 
        animate={{ rotate: musicEnabled ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="absolute -top-4 -right-4 w-4 h-24 bg-white/50 backdrop-blur-md rounded-full origin-top transform drop-shadow-xl z-20 border border-emerald-300 pointer-events-none"
       >
        <div className="absolute -bottom-2 -left-3 w-6 h-8 bg-emerald-100 rounded-sm border border-emerald-300 flex justify-center items-end pb-1">
         <div className="w-1 h-3 bg-emerald-500 rounded-full" />
        </div>
        {/* Pivot */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-emerald-100 border-[3px] border-emerald-300 shadow-sm" />
       </motion.div>
      </div>

      <div className="text-center mb-6 pointer-events-none">
       <h3 className="text-2xl font-black mb-1 drop-shadow-sm text-emerald-900">
        {currentTrack.name}
       </h3>
       <p className="text-sm font-semibold opacity-80 flex items-center justify-center gap-2 text-emerald-700">
        {musicEnabled && <Sparkles size={12} className="text-emerald-500 animate-pulse" />}
        {musicEnabled ? "Sedang Diputar..." : "Jeda"}
       </p>
      </div>

      {/* Main Controls */}
      <div className="flex items-center gap-6 mb-8 mt-2">
       <button 
        onClick={() => {
         const idx = MUSIC_TRACKS.findIndex(t => t.url === musicTrack);
         const nextIdx = (idx - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
         setMusicTrack(MUSIC_TRACKS[nextIdx].url);
         setMusicEnabled(true);
        }}
        className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-emerald-700 border border-emerald-200 hover:scale-110 active:scale-95 transition-all shadow-sm"
       >
        <motion.div whileTap={{ x: -2 }}>
         <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="19 20 9 12 19 4 19 20"></polygon><rect x="5" y="4" width="3" height="16" rx="1"></rect></svg>
        </motion.div>
       </button>
       
       <button 
        onClick={() => setMusicEnabled(!musicEnabled)}
        className="w-20 h-20 rounded-[28px] flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-xl"
        style={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)" }}
       >
        {musicEnabled ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-2" />}
       </button>

       <button 
        onClick={() => {
         const idx = MUSIC_TRACKS.findIndex(t => t.url === musicTrack);
         const nextIdx = (idx + 1) % MUSIC_TRACKS.length;
         setMusicTrack(MUSIC_TRACKS[nextIdx].url);
         setMusicEnabled(true);
        }}
        className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-emerald-700 border border-emerald-200 hover:scale-110 active:scale-95 transition-all shadow-sm"
       >
        <motion.div whileTap={{ x: 2 }}>
         <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 4 15 12 5 20 5 4"></polygon><rect x="16" y="4" width="3" height="16" rx="1"></rect></svg>
        </motion.div>
       </button>
      </div>

      <div className="w-full flex items-center gap-3 px-2 bg-white/40 p-4 rounded-2xl border border-emerald-100 shadow-sm">
       <VolumeX size={20} className="text-emerald-500" />
       <input 
        type="range" 
        min="0" max="1" step="0.05"
        value={musicVolume}
        onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{ background: "rgba(16,185,129,0.2)", accentColor: "#10b981" }}
       />
       <Volume2 size={20} className="text-emerald-600" style={{ dropShadow: "0 2px 4px rgba(16,185,129,0.3)" }} />
      </div>

     </motion.div>

     <button onClick={onClose} className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/20 border border-white/30 text-white backdrop-blur-md hover:bg-white/40 active:scale-95 transition-all shadow-lg hover:rotate-90">
      <X size={24} />
     </button>
    </motion.div>
   )}
  </AnimatePresence>
 )
}

`;

code = code.substring(0, oldMusicStart) + newMusicModal + '\n' + code.substring(oldMusicEnd);


// 2. Add LanguageModal based on ThemePicker
const langModal = `function LanguagePicker({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
 const { lang, setLang } = useLang();
 const { theme } = useNavTheme();
 const sortedLangs = useMemo(() => [...LANGS].sort((a, b) => a.name.localeCompare(b.name)), []);
 
 const [activeIndex, setActiveIndex] = useState(0);

 useEffect(() => {
  if (isOpen) {
   const idx = sortedLangs.findIndex(l => l.code === lang);
   if (idx !== -1) setActiveIndex(idx);
  }
 }, [isOpen, lang, sortedLangs]);

 const handleNext = () => setActiveIndex((i) => (i + 1) % sortedLangs.length);
 const handlePrev = () => setActiveIndex((i) => (i - 1 + sortedLangs.length) % sortedLangs.length);

 return (
  <AnimatePresence>
   {isOpen && (
    <motion.div
     initial={{ opacity: 0 }}
     animate={{ opacity: 1 }}
     exit={{ opacity: 0 }}
     className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
     style={{ background: theme.pageBgGradient, transition: "background 0.5s ease" }}
    >
     <div className="absolute inset-0 bg-white/20 backdrop-blur-md pointer-events-none" />

     {/* Senter Cahaya (Flashlight Spotlight) minimal */}
     <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-t from-white/30 to-transparent" />

     <div className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center justify-center h-full">
      <div className="text-center mb-10 w-full relative">
       <motion.h2 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl sm:text-4xl font-black flex justify-center items-center gap-3 drop-shadow-sm"
        style={{ color: theme.headingColor }}
       >
        <Globe className="animate-pulse" size={28} />
        Pilih Bahasa
        <Globe className="animate-pulse" size={28} />
       </motion.h2>

       <motion.button
         onClick={onClose}
         whileHover={{ scale: 1.1, rotate: 90 }}
         whileTap={{ scale: 0.9 }}
         className="absolute right-0 top-0 p-3 rounded-full bg-white/30 text-white backdrop-blur-md shadow-lg border border-white/40"
       >
        <X size={24} />
       </motion.button>
      </div>

      <div className="relative w-full h-[460px] flex items-center justify-center perspective-[1200px]">
       <button 
         onClick={handlePrev} 
         className="absolute left-4 sm:left-10 z-50 p-4 rounded-full bg-white/70 border-2 border-white/50 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
         style={{ color: theme.headingColor }}
       >
         <ArrowLeft size={28} />
       </button>

       {sortedLangs.map((l, i) => {
        let offset = i - activeIndex;
        if (offset < -Math.floor(sortedLangs.length / 2)) offset += sortedLangs.length;
        if (offset > Math.floor(sortedLangs.length / 2)) offset -= sortedLangs.length;

        const isActive = offset === 0;
        const x = offset * 220;
        const z = -Math.abs(offset) * 150;
        const rotateY = offset * -25;
        const scale = isActive ? 1.1 : 0.85;
        const opacity = Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.3;

        if (Math.abs(offset) > 3) return null;

        return (
         <motion.div
          key={l.code}
          className="absolute flex"
          animate={{ x, z, rotateY, scale, opacity, zIndex: 10 - Math.abs(offset) }}
          transition={{ type: "spring", stiffness: 220, damping: 25 }}
          style={{ transformStyle: "preserve-3d" }}
         >
          <motion.div
           onClick={() => {
            if (isActive) {
             setLang(l.code);
             onClose();
            } else {
             setActiveIndex(i);
            }
           }}
           whileHover={isActive ? { scale: 1.05 } : {}}
           whileTap={{ scale: 0.95 }}
           className={\`relative w-[260px] h-[340px] flex flex-col items-center justify-center p-6 rounded-[40px] border-[3px] shadow-2xl overflow-hidden cursor-pointer transition-all duration-300 \${isActive ? 'border-indigo-400 bg-white/95' : 'border-white/50 bg-white/70'}\`}
           style={{ backdropFilter: "blur(12px)" }}
          >
           
           <div className="flex items-center justify-center w-32 h-24 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border-4 border-white shadow-lg mb-6 overflow-hidden transform group-hover:scale-110 transition-transform duration-300">
            <img src={\`https://flagcdn.com/w160/\${l.country}.png\`} alt={l.name} className="w-full h-full object-cover" />
           </div>
           
           <h3 className="font-extrabold text-2xl text-center text-slate-800 leading-tight drop-shadow-sm mb-2 font-quicksand">
            {l.name}
           </h3>

           <div className="flex-1" />
           
           {isActive ? (
            <button 
             className="px-6 py-3 rounded-full text-white font-bold shadow-md hover:shadow-lg transition-all w-full text-sm tracking-wide active:scale-95"
             style={{ background: theme.ctaGradient || theme.btnBg, boxShadow: theme.ctaShadow }}
             onClick={(e) => {
              e.stopPropagation();
              setLang(l.code);
              onClose();
             }}
            >
             Pilih Bahasa
            </button>
           ) : (
            <span className="px-6 py-2 rounded-full font-bold text-sm shadow-sm opacity-80 bg-slate-100 text-slate-600">
             Pilih
            </span>
           )}

          </motion.div>
         </motion.div>
        );
       })}

       <button 
         onClick={handleNext} 
         className="absolute right-4 sm:right-10 z-50 p-4 rounded-full bg-white/70 border-2 border-white/50 shadow-lg hover:bg-white hover:scale-110 transition-all active:scale-95"
         style={{ color: theme.headingColor }}
       >
         <ArrowRight size={28} />
       </button>
      </div>
     </div>
    </motion.div>
   )}
  </AnimatePresence>
 );
}
`;

code = code.replace(/function WebswapMenu\(\{/, langModal + '\nfunction WebswapMenu({');

// 3. Add Language to state in WebswapMenu
code = code.replace(
  'const [showMusic, setShowMusic] = useState(false);',
  'const [showMusic, setShowMusic] = useState(false);\n const [showLangPicker, setShowLangPicker] = useState(false);'
);

// 4. Update the dropdown menus in WebswapMenu
code = code.replace(
  '<FlashlightThemePicker isOpen={showThemePicker} onClose={() => { setShowThemePicker(false); setOpen(true); }} />',
  '<FlashlightThemePicker isOpen={showThemePicker} onClose={() => { setShowThemePicker(false); setOpen(true); }} />\n   <LanguagePicker isOpen={showLangPicker} onClose={() => { setShowLangPicker(false); setOpen(true); }} />'
);

// 5. Replace the entire SECTION BAHASA with just a button
const oldNavStart = code.indexOf('{/* SECTION NAVIGASI UTAMA */}');
const oldNavEnd = code.indexOf('</motion.div>', oldNavStart);

const newNav = `{/* SECTION NAVIGASI UTAMA */}
      <div className="mb-2 flex flex-col gap-1.5">
       <button
        onClick={() => { setOpen(false); setShowMusic(true); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)", color: "white" }}>
         <Music size={15} />
        </div>
        <div className="flex-1 truncate">Musik Fokus</div>
       </button>

       <button
        onClick={() => { setOpen(false); setShowThemePicker(true); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)", color: "white" }}>
         <Palette size={15} />
        </div>
        <div className="flex-1 truncate">{t("themeTab")}</div>
       </button>

       <button
        onClick={() => { setOpen(false); setShowLangPicker(true); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #ec4899 0%, #be185d 100%)", color: "white" }}>
         <Globe size={15} />
        </div>
        <div className="flex-1 truncate">{t("languageTab")}</div>
       </button>

       <div className="h-px w-full my-2 opacity-20" style={{ backgroundColor: theme.btnBorder }}></div>

       <button
        onClick={() => { setOpen(false); onShowLampiran(); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "white" }}>
         <FileText size={15} />
        </div>
        <div className="flex-1 truncate">{t("lampiran")}</div>
       </button>

       <button
        onClick={() => { setOpen(false); onShowAbout(); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", color: "white" }}>
         <Info size={15} />
        </div>
        <div className="flex-1 truncate">{t("tentang")}</div>
       </button>
      </div>`;

code = code.substring(0, oldNavStart) + newNav + '\n     </motion.div>' + code.substring(oldNavEnd + 13);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
