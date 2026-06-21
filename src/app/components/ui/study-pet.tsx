import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { useState, useEffect } from "react";
import { MessageCircle, X, Music, Disc3, Play, Pause } from "lucide-react";
import sertaSowieImg from "../../../imports/SOWIE.webp";
import daunBeterbanganImg from "../../../imports/Daun_Beterbangan.webp";

const quotes = [
  "Ayo semangat belajarnya, Eco Hero!",
  "Aku Sowie! Senang bisa menemanimu.",
  "Sudah memilah sampah hari ini?",
  "Kerja bagus! Terus kumpulkan XP!",
  "Dunia hijau menantimu!"
];

export function StudyPet() {
  const { petEnabled, setPetEnabled, musicWidgetVisible, setMusicWidgetVisible, musicEnabled, setMusicEnabled } = useStore();
  const [quote, setQuote] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [animationState, setAnimationState] = useState<"idle" | "walking" | "goyang">("idle");
  const [flyingLeaves, setFlyingLeaves] = useState<{ id: string; x: number; y: number; rotation: number }[]>([]);

  // Periodically change behaviors
  useEffect(() => {
    if (!petEnabled) return;
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.3) {
        setAnimationState("walking");
        setTimeout(() => setAnimationState("idle"), 4000); // walk for 4s
      } else if (rand < 0.55) {
        setAnimationState("goyang");
        setTimeout(() => setAnimationState("idle"), 3500); // wiggle for 3.5s
      }
    }, 12000); // check behavior switch every 12 seconds
    return () => clearInterval(interval);
  }, [petEnabled]);

  // Determine animation configuration for the mascot image
  let imgAnimate: any = {};
  let imgTransition: any = {};

  if (animationState === "walking") {
    imgAnimate = {
      y: [0, -8, 2, -8, 0],
      rotate: [0, -10, 10, -10, 0],
      x: [0, -5, 5, -5, 0],
      scaleY: [1, 0.92, 1, 0.92, 1]
    };
    imgTransition = {
      duration: 1.2,
      repeat: Infinity,
      ease: "easeInOut"
    };
  } else if (animationState === "goyang") {
    imgAnimate = {
      rotate: [0, -15, 15, -15, 15, 0],
      scale: [1, 1.1, 0.95, 1.1, 1],
      y: [0, -5, 0, -5, 0]
    };
    imgTransition = {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut"
    };
  } else {
    // idle floating/breathing behavior
    imgAnimate = {
      y: [0, 3, 0],
      scaleY: [1, 1.04, 1]
    };
    imgTransition = {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    };
  }

  if (!petEnabled && !musicWidgetVisible) return null;

  return (
    <div className="fixed bottom-24 right-6 z-[90] md:bottom-8 md:right-8 pointer-events-none flex flex-col items-end gap-4">
      {/* Mini Music Widget */}
      <AnimatePresence>
        {musicWidgetVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="pointer-events-auto relative mr-4"
          >
            <div className="relative group flex items-center justify-center w-[76px] h-[76px] rounded-full shadow-lg border-[3px] border-sky-200" style={{ background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)" }}>
              {/* Close Button */}
              <button 
                onClick={() => setMusicWidgetVisible(false)}
                className="absolute -top-1 -right-1 bg-rose-500 text-white w-5 h-5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-50 shadow-md hover:bg-rose-600 hover:scale-110"
              >
                <X size={12} />
              </button>

              <button 
                onClick={() => setMusicEnabled(!musicEnabled)}
                className="w-full h-full rounded-full flex items-center justify-center relative overflow-hidden p-1.5"
              >
                {/* Shadow under the record itself inside the player frame */}
                <div className="absolute inset-0 rounded-full bg-sky-900/5 blur-[2px]" />
                
                {/* The Record */}
                <motion.div
                  animate={{ rotate: musicEnabled ? 360 : 0 }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full rounded-full bg-emerald-400 border-[3px] border-emerald-500 flex items-center justify-center relative shadow-[inset_0_2px_6px_rgba(255,255,255,0.4)]"
                >
                  {/* Record grooves */}
                  <div className="absolute inset-[3px] border border-emerald-500/40 rounded-full pointer-events-none" />
                  <div className="absolute inset-[7px] border border-emerald-500/40 rounded-full pointer-events-none" />
                  <div className="absolute inset-[11px] border border-emerald-500/40 rounded-full pointer-events-none" />
                  
                  {/* Center Label */}
                  <div className="w-[18px] h-[18px] rounded-full bg-gradient-to-br from-sky-100 to-sky-300 flex items-center justify-center border border-emerald-600 shadow-inner z-10 pointer-events-none relative">
                    {/* Spindle hole */}
                    <div className="absolute w-[4px] h-[4px] bg-sky-800 rounded-full shadow-inner" />
                  </div>
                </motion.div>
                
                {/* Play/Pause Overlay */}
                <div className={`absolute inset-1.5 bg-emerald-900/30 flex items-center justify-center transition-opacity rounded-full z-20 ${musicEnabled ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                  {musicEnabled ? <Pause size={18} className="text-white drop-shadow-md" fill="white" /> : <Play size={18} className="text-white drop-shadow-md flex items-center justify-center ml-0.5" fill="white" />}
                </div>
              </button>
            </div>
            
            {/* Shadow under vinyl widget */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-2 bg-sky-900/15 blur-sm rounded-full" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sowie Mascot */}
      <AnimatePresence>
        {petEnabled && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            className="flex flex-col items-end relative pointer-events-auto"
          >
            <AnimatePresence>
              {showQuote && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="mb-2 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 border-emerald-200 relative mb-4 mr-4 pointer-events-auto"
                  style={{ maxWidth: 180 }}
                >
                  <div className="text-xs font-bold text-emerald-800 leading-snug">
                    {quote}
                  </div>
                  <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b-2 border-r-2 border-emerald-200 rotate-45" />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="relative group">
              {/* Close Button */}
              <button 
                onClick={() => setPetEnabled(false)}
                className="absolute top-0 right-0 bg-rose-500 text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-50 shadow-md hover:bg-rose-600 hover:scale-110"
              >
                <X size={14} />
              </button>

              <motion.button
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
                  setShowQuote(true);
                  // React with an animation on click
                  setAnimationState(Math.random() > 0.5 ? "goyang" : "walking");
                  setTimeout(() => setAnimationState("idle"), 3500);
                  setTimeout(() => setShowQuote(false), 4000);

                  // generate leaves scattered around much wider
                  const newLeaves = Array.from({ length: 15 }).map((_, i) => ({
                    id: `${Date.now()}-${i}`,
                    x: (Math.random() - 0.5) * 600,
                    y: (Math.random() - 0.5) * 600 - 100,
                    rotation: Math.random() * 360
                  }));
                  
                  setFlyingLeaves(prev => [...prev, ...newLeaves]);
                  
                  setTimeout(() => {
                    setFlyingLeaves(prev => prev.filter(l => !newLeaves.find(nl => nl.id === l.id)));
                  }, 1500);
                }}
                className="w-24 h-24 bg-sky-200 rounded-full flex items-center justify-center shadow-2xl relative cursor-pointer"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <motion.img 
                  src={sertaSowieImg} 
                  alt="Sowie Pet" 
                  className="w-32 h-32 max-w-none object-contain drop-shadow-md absolute -bottom-1 z-20"
                  animate={imgAnimate}
                  transition={imgTransition}
                />
                
                <AnimatePresence>
                  {flyingLeaves.map(leaf => (
                    <motion.img
                      key={leaf.id}
                      src={daunBeterbanganImg}
                      initial={{ opacity: 1, scale: 0.5, x: 0, y: 0, rotate: 0 }}
                      animate={{ opacity: [1, 1, 0], scale: 2.5, x: leaf.x, y: leaf.y, rotate: leaf.rotation }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="absolute top-1/2 left-1/2 w-12 h-12 object-contain pointer-events-none -ml-6 -mt-6 z-0"
                      style={{ filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.3))" }}
                    />
                  ))}
                </AnimatePresence>

                <div className="absolute top-0 right-0 bg-emerald-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce z-30 group-hover:opacity-0 transition-opacity">
                  <MessageCircle size={11} />
                </div>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
