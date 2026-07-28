import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { useState, useEffect } from "react";
import {
  MessageCircle,
  X,
  Music,
  Disc3,
  Play,
  Pause,
  SkipForward,
  SkipBack,
} from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";
import sertaSowieImg from "../../../imports/SOWIE.webp";
import daunBeterbanganImg from "../../../imports/Daun_Beterbangan.webp";
import { MUSIC_TRACKS } from "../../data/music-tracks";
import { playSFX } from "../../utils/sfx";

const quotes = [
  "Ayo semangat belajarnya, Eco Hero!",
  "Aku Sowie! Senang bisa menemanimu.",
  "Sudah memilah sampah hari ini?",
  "Kerja bagus! Terus kumpulkan XP!",
  "Dunia hijau menantimu!",
];

export function StudyPet() {
  const {
    petEnabled,
    setPetEnabled,
    musicWidgetVisible,
    setMusicWidgetVisible,
    musicEnabled,
    setMusicEnabled,
    musicTrack,
    setMusicTrack,
  } = useStore();
  const { theme } = useNavTheme();

  const handleNextTrack = () => {
    playSFX("click");
    const currentIdx = MUSIC_TRACKS.findIndex((t) => t.url === musicTrack);
    const nextIdx = (currentIdx + 1) % MUSIC_TRACKS.length;
    setMusicTrack(MUSIC_TRACKS[nextIdx].url);
    if (!musicEnabled) setMusicEnabled(true);
  };

  const handlePrevTrack = () => {
    playSFX("click");
    const currentIdx = MUSIC_TRACKS.findIndex((t) => t.url === musicTrack);
    const prevIdx =
      (currentIdx - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    setMusicTrack(MUSIC_TRACKS[prevIdx].url);
    if (!musicEnabled) setMusicEnabled(true);
  };

  const currentTrack = MUSIC_TRACKS.find((t) => t.url === musicTrack);
  const [quote, setQuote] = useState("");
  const [showQuote, setShowQuote] = useState(false);
  const [animationState, setAnimationState] = useState<
    "idle" | "walking" | "goyang"
  >("idle");
  const [flyingLeaves, setFlyingLeaves] = useState<
    { id: string; x: number; y: number; rotation: number; type: "leaf" | "heart" }[]
  >([]);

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
      scaleY: [1, 0.92, 1, 0.92, 1],
    };
    imgTransition = {
      duration: 1.2,
      repeat: Infinity,
      ease: "easeInOut",
    };
  } else if (animationState === "goyang") {
    imgAnimate = {
      rotate: [0, -15, 15, -15, 15, 0],
      scale: [1, 1.1, 0.95, 1.1, 1],
      y: [0, -5, 0, -5, 0],
    };
    imgTransition = {
      duration: 1.5,
      repeat: Infinity,
      ease: "easeInOut",
    };
  } else {
    // idle floating/breathing behavior
    imgAnimate = {
      y: [0, 3, 0],
      scaleY: [1, 1.04, 1],
    };
    imgTransition = {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    };
  }

  return (
    <div className="fixed bottom-28 right-2 md:bottom-8 md:right-4 pointer-events-auto flex flex-col items-center gap-4 z-[9999]" style={{ zIndex: 9999 }}>
      {/* Mini Music Widget */}
      <AnimatePresence>
        {musicWidgetVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: 20 }}
            className="pointer-events-auto relative"
          >
            <div className="flex flex-col items-center gap-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTrack?.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="backdrop-blur-md px-4 py-1.5 rounded-full text-[11px] font-bold shadow-lg border flex items-center gap-2 whitespace-nowrap"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.accentColor + "44",
                    color: theme.headingColor,
                    fontFamily: "'Poppins', sans-serif",
                  }}
                >
                  <span className="text-base">
                    {currentTrack?.emoji || "🎵"}
                  </span>
                  <span>
                    {currentTrack?.nameId || "Music"}
                  </span>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={handlePrevTrack}
                  className="w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-colors border-2"
                  style={{
                    backgroundColor: theme.cardBg,
                    color: theme.accentColor,
                    borderColor: theme.accentColor + "33",
                  }}
                >
                  <SkipBack size={16} fill="currentColor" />
                </motion.button>

                <div
                  className="relative group flex items-center justify-center w-[90px] h-[90px] rounded-full shadow-2xl border-[4px]"
                  style={{
                    backgroundColor: theme.cardBg,
                    borderColor: theme.accentColor + "33",
                    background: theme.pageBgGradient,
                  }}
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setMusicWidgetVisible(false)}
                    className="absolute -top-1 -left-1 bg-rose-500 text-white w-6 h-6 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-50 shadow-md hover:bg-rose-600 hover:scale-110"
                  >
                    <X size={14} />
                  </button>

                  <button
                    onClick={() => {
                      setMusicEnabled(!musicEnabled);
                      playSFX("click");
                    }}
                    className="w-full h-full rounded-full flex items-center justify-center relative overflow-hidden p-1.5"
                  >
                    {/* The Record */}
                    <motion.div
                      animate={{ rotate: musicEnabled ? 360 : 0 }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="w-full h-full rounded-full border-[3px] flex items-center justify-center relative shadow-[inset_0_2px_12px_rgba(255,255,255,0.15)]"
                      style={{
                        backgroundColor: theme.accentColor,
                        borderColor: theme.accentColor,
                        boxShadow:
                          "inset 0 2px 12px rgba(255,255,255,0.2), inset 0 -2px 12px rgba(0,0,0,0.2)",
                      }}
                    >
                      {/* Record grooves */}
                      <div
                        className="absolute inset-[4px] border rounded-full pointer-events-none"
                        style={{ borderColor: theme.cardBg + "66" }}
                      />
                      <div
                        className="absolute inset-[10px] border rounded-full pointer-events-none"
                        style={{ borderColor: theme.cardBg + "66" }}
                      />
                      <div
                        className="absolute inset-[18px] border rounded-full pointer-events-none"
                        style={{ borderColor: theme.cardBg + "66" }}
                      />

                      {/* Center Label */}
                      <div
                        className="w-[28px] h-[28px] rounded-full flex items-center justify-center border-2 border-neutral-800 shadow-xl z-10 pointer-events-none relative overflow-hidden"
                        style={{
                          background: theme.chipBg,
                          borderColor: theme.cardBg,
                        }}
                      >
                        <span className="text-xs">
                          {currentTrack?.emoji || "🎵"}
                        </span>
                        {/* Spindle hole */}
                        <div
                          className="absolute w-[4px] h-[4px] rounded-full shadow-inner"
                          style={{ backgroundColor: theme.accentColor }}
                        />
                      </div>
                    </motion.div>

                    {/* Play/Pause Overlay */}
                    <div
                      className={`absolute inset-1.5 bg-black/30 flex items-center justify-center transition-opacity rounded-full z-20 ${musicEnabled ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}
                    >
                      {musicEnabled ? (
                        <Pause
                          size={24}
                          className="text-white drop-shadow-lg"
                          fill="white"
                        />
                      ) : (
                        <Play
                          size={24}
                          className="text-white drop-shadow-lg flex items-center justify-center ml-1"
                          fill="white"
                        />
                      )}
                    </div>
                  </button>
                </div>

                <motion.button
                  whileHover={{ scale: 1.15 }}
                  whileTap={{ scale: 0.85 }}
                  onClick={handleNextTrack}
                  className="w-8 h-8 rounded-full shadow-md flex items-center justify-center transition-colors border-2"
                  style={{
                    backgroundColor: theme.cardBg,
                    color: theme.accentColor,
                    borderColor: theme.accentColor + "33",
                  }}
                >
                  <SkipForward size={16} fill="currentColor" />
                </motion.button>
              </div>
            </div>

            {/* Shadow under vinyl widget */}
            <div
              className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-3 blur-md rounded-full opacity-30"
              style={{ backgroundColor: theme.accentColor }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sowie Mascot */}
      <AnimatePresence>
        {petEnabled && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.5, x: 20 }}
            className="flex flex-col items-center relative pointer-events-auto"
          >
            <AnimatePresence>
              {showQuote && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="mb-2 bg-white px-4 py-2 rounded-2xl shadow-lg border-2 relative mb-4 pointer-events-auto"
                  style={{
                    maxWidth: 180,
                    borderColor: theme.accentColor + "44",
                  }}
                >
                  <div
                    className="text-xs font-bold leading-snug"
                    style={{ color: theme.accentColor }}
                  >
                    {quote}
                  </div>
                  <div
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 rotate-45"
                    style={{ borderColor: theme.accentColor + "44" }}
                  />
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
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => {
                  playSFX("rustle", 1.0);
                  playSFX("sparkle", 0.6);
                  setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
                  setShowQuote(true);
                  setAnimationState(Math.random() > 0.5 ? "goyang" : "walking");
                  setTimeout(() => setAnimationState("idle"), 3500);
                  setTimeout(() => setShowQuote(false), 4000);

                  const newLeaves = Array.from({ length: 15 }).map((_, i) => ({
                    id: `${Date.now()}-${i}`,
                    x: (Math.random() - 0.5) * 600,
                    y: (Math.random() - 0.5) * 600 - 100,
                    rotation: Math.random() * 360,
                    type: "leaf",
                  })) as { id: string; x: number; y: number; rotation: number; type: "leaf" | "heart" }[];

                  setFlyingLeaves((prev) => [...prev, ...newLeaves]);

                  setTimeout(() => {
                    setFlyingLeaves((prev) =>
                      prev.filter(
                        (l) => !newLeaves.find((nl) => nl.id === l.id),
                      ),
                    );
                  }, 1500);
                }}
                className="w-28 h-28 rounded-full flex items-center justify-center shadow-2xl relative cursor-pointer"
                style={{
                  backgroundColor: theme.chipBg,
                  border: `3px solid ${theme.accentColor}33`,
                }}
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <motion.img
                  src={sertaSowieImg}
                  alt="Sowie Pet"
                  className="w-36 h-36 max-w-none object-contain drop-shadow-md absolute -bottom-1 z-20"
                  animate={imgAnimate}
                  transition={imgTransition}
                />

                <AnimatePresence>
                  {flyingLeaves.map((leaf) => (
                    leaf.type === "leaf" ? (
                      <motion.img
                        key={leaf.id}
                        src={daunBeterbanganImg}
                        initial={{
                          opacity: 1,
                          scale: 0.5,
                          x: 0,
                          y: 0,
                          rotate: 0,
                        }}
                        animate={{
                          opacity: [1, 1, 0],
                          scale: 2.5,
                          x: leaf.x,
                          y: leaf.y,
                          rotate: leaf.rotation,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-1/2 left-1/2 w-12 h-12 object-contain pointer-events-none -ml-6 -mt-6 z-0"
                        style={{
                          filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.3))",
                        }}
                      />
                    ) : (
                      <motion.div
                        key={leaf.id}
                        initial={{
                          opacity: 1,
                          scale: 0.5,
                          x: 0,
                          y: 0,
                          rotate: 0,
                        }}
                        animate={{
                          opacity: [1, 1, 0],
                          scale: 2.5,
                          x: leaf.x,
                          y: leaf.y,
                          rotate: leaf.rotation,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute top-1/2 left-1/2 text-2xl pointer-events-none -ml-3 -mt-3 z-0"
                        style={{
                          filter: "drop-shadow(0px 10px 15px rgba(0,0,0,0.3))",
                        }}
                      >
                        ❤️
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>

                <div
                  className="absolute top-0 right-0 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md animate-bounce z-30 group-hover:opacity-0 transition-opacity"
                  style={{ backgroundColor: theme.accentColor }}
                >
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
