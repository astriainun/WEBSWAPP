const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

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
      className="w-full max-w-sm rounded-[40px] p-8 shadow-2xl relative overflow-hidden flex flex-col items-center"
      style={{ background: theme.cardBg, border: \`2px solid \${theme.cardBorder}\` }}
     >
      
      {/* Vinyl Record */}
      <div className="relative w-48 h-48 mb-6 mt-4">
       {/* Frame shadow */}
       <div className="absolute inset-0 rounded-full bg-black/10 translate-y-3 blur-md" />
       
       {/* The Record */}
       <motion.div 
        animate={{ rotate: musicEnabled ? 360 : 0 }}
        transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        className="relative w-full h-full rounded-full bg-slate-900 border-[8px] border-slate-800 flex items-center justify-center shadow-[inset_0_4px_10px_rgba(255,255,255,0.1)] overflow-hidden"
       >
         {/* Record grooves */}
         <div className="absolute inset-2 border border-slate-700/50 rounded-full pointer-events-none" />
         <div className="absolute inset-6 border border-slate-700/50 rounded-full pointer-events-none" />
         <div className="absolute inset-10 border border-slate-700/50 rounded-full pointer-events-none" />
         
         {/* Center Label */}
         <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-teal-400 flex items-center justify-center border-2 border-slate-800 shadow-inner z-10 pointer-events-none">
          <span className="text-2xl drop-shadow-md">{currentTrack.emoji}</span>
          {/* Spindle hole */}
          <div className="absolute w-3 h-3 bg-slate-900 rounded-full border border-slate-700" />
         </div>

         {/* Light reflection */}
         <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent w-[150%] h-[150%] -translate-x-1/4 -translate-y-1/4 rotate-45 pointer-events-none" />
       </motion.div>

       {/* Tonearm (Jarum jam) */}
       <motion.div 
        animate={{ rotate: musicEnabled ? 20 : 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="absolute -top-4 -right-4 w-4 h-24 bg-slate-300 rounded-full origin-top transform drop-shadow-xl z-20 border border-slate-400 pointer-events-none"
       >
        <div className="absolute -bottom-2 -left-3 w-6 h-8 bg-slate-400 rounded-sm border border-slate-500 flex justify-center items-end pb-1">
         <div className="w-1 h-3 bg-slate-600 rounded-full" />
        </div>
        {/* Pivot */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-slate-400 border-[3px] border-slate-500 shadow-sm" />
       </motion.div>
      </div>

      <div className="text-center mb-6 pointer-events-none">
       <h3 className="text-2xl font-black mb-1 drop-shadow-sm" style={{ color: theme.headingColor }}>
        {currentTrack.name}
       </h3>
       <p className="text-sm font-semibold opacity-60 flex items-center justify-center gap-2" style={{ color: theme.textColor }}>
        {musicEnabled && <Sparkles size={12} className="text-yellow-500 animate-pulse" />}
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
        className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-slate-600 hover:scale-110 active:scale-95 transition-all shadow-sm"
       >
        <motion.div whileTap={{ x: -2 }}>
         <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="19 20 9 12 19 4 19 20"></polygon><rect x="5" y="4" width="3" height="16" rx="1"></rect></svg>
        </motion.div>
       </button>
       
       <button 
        onClick={() => setMusicEnabled(!musicEnabled)}
        className="w-20 h-20 rounded-[28px] flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all shadow-xl"
        style={{ background: theme.ctaGradient || "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)" }}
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
        className="w-12 h-12 rounded-full flex items-center justify-center bg-white/50 text-slate-600 hover:scale-110 active:scale-95 transition-all shadow-sm"
       >
        <motion.div whileTap={{ x: 2 }}>
         <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 4 15 12 5 20 5 4"></polygon><rect x="16" y="4" width="3" height="16" rx="1"></rect></svg>
        </motion.div>
       </button>
      </div>

      <div className="w-full flex items-center gap-3 px-2 bg-white/30 p-4 rounded-2xl border border-white/40 shadow-inner">
       <VolumeX size={20} className="text-slate-400" />
       <input 
        type="range" 
        min="0" max="1" step="0.05"
        value={musicVolume}
        onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer"
        style={{ background: "rgba(0,0,0,0.1)", accentColor: theme.accentColor || "#6366f1" }}
       />
       <Volume2 size={20} style={{ color: theme.accentColor || "#6366f1", dropShadow: "0 2px 4px rgba(0,0,0,0.1)" }} />
      </div>

     </motion.div>

     <button onClick={onClose} className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 border border-white/20 text-white backdrop-blur-md hover:bg-white/30 active:scale-95 transition-all shadow-lg hover:rotate-90">
      <X size={24} />
     </button>
    </motion.div>
   )}
  </AnimatePresence>
 )
}`;

const startIdx = code.indexOf('function FokusMusicModal({');
const endIdx = code.indexOf('function WebswapMenu({', startIdx);
code = code.substring(0, startIdx) + newMusicModal + '\n\n' + code.substring(endIdx);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
