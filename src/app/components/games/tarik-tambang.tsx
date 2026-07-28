import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { ArrowLeft, RotateCcw, Sparkles, Star, Trophy } from "lucide-react";

function renderTarikCharacter(faceOf: string) {
  switch (faceOf) {
    case "🦉": // Sowie Regular
      return (
        <svg
          className="w-24 h-24 drop-shadow-lg"
          viewBox="0 0 120 120"
          fill="none"
        >
          {/* Shadow ellipse */}
          <ellipse
            cx="60"
            cy="110"
            rx="35"
            ry="8"
            fill="#cbd5e1"
            opacity="0.6"
          />
          {/* Feet */}
          <circle cx="48" cy="104" r="5" fill="#ea580c" />
          <circle cx="72" cy="104" r="5" fill="#ea580c" />
          {/* Body */}
          <ellipse
            cx="60"
            cy="65"
            rx="40"
            ry="44"
            fill="#f59e0b"
            stroke="#78350f"
            strokeWidth="3.5"
          />
          <ellipse cx="60" cy="71" rx="24" ry="28" fill="#fef3c7" />
          {/* Face rings */}
          <ellipse
            cx="43"
            cy="45"
            rx="14"
            ry="14"
            fill="white"
            stroke="#78350f"
            strokeWidth="2.5"
          />
          <circle cx="43" cy="45" r="7" fill="#1e293b" />
          <circle cx="45" cy="42" r="2.5" fill="white" />
          <ellipse
            cx="77"
            cy="45"
            rx="14"
            ry="14"
            fill="white"
            stroke="#78350f"
            strokeWidth="2.5"
          />
          <circle cx="77" cy="45" r="7" fill="#1e293b" />
          <circle cx="79" cy="42" r="2.5" fill="white" />
          {/* Beak */}
          <polygon points="60,49 53,59 67,59" fill="#ea580c" />
          {/* Mini Graduation/Peduli Cap on Sowie */}
          <polygon
            points="60,10 40,20 60,30 80,20"
            fill="#047857"
            stroke="#059669"
            strokeWidth="2"
          />
          <rect x="58" y="12" width="4" height="4" fill="#fbbf24" />
        </svg>
      );
    case "😭": // Sowie Crying
      return (
        <svg
          className="w-24 h-24 drop-shadow-lg"
          viewBox="0 0 120 120"
          fill="none"
        >
          <ellipse
            cx="60"
            cy="110"
            rx="32"
            ry="7"
            fill="#cbd5e1"
            opacity="0.6"
          />
          <circle cx="48" cy="104" r="4.5" fill="#ea580c" />
          <circle cx="72" cy="104" r="4.5" fill="#ea580c" />
          <ellipse
            cx="60"
            cy="65"
            rx="40"
            ry="44"
            fill="#f59e0b"
            stroke="#78350f"
            strokeWidth="3.5"
          />
          <ellipse cx="60" cy="71" rx="24" ry="28" fill="#fef3c7" />
          {/* Sad Eyes (U-shapes) */}
          <path
            d="M33 46 Q43 36 48 48"
            stroke="#1e293b"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M87 46 Q77 36 72 48"
            stroke="#1e293b"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Blue stream tears */}
          <path
            d="M38 52 C38 52 34 68 34 72 C34 76 40 76 40 72 Z"
            fill="#38bdf8"
          />
          <path
            d="M82 52 C82 52 86 68 86 72 C86 76 80 76 80 72 Z"
            fill="#38bdf8"
          />
          <polygon points="60,51 54,58 66,58" fill="#ea580c" />
        </svg>
      );
    case "👿":
    case "😈": // Plastic Monster Active
      return (
        <svg
          className="w-24 h-24 drop-shadow-lg"
          viewBox="0 0 120 120"
          fill="none"
        >
          <ellipse
            cx="60"
            cy="110"
            rx="40"
            ry="9"
            fill="#f87171"
            opacity="0.3"
          />
          {/* Rough crumpled garbage sack shape */}
          <path
            d="M60 20 C25 22 18 52 23 80 C32 96 88 96 97 80 C102 52 95 22 60 20 Z"
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="3.5"
          />
          {/* Garbage warning marks or toxic hazard banner */}
          <path
            d="M42 55 L78 55 M38 68 L82 68"
            stroke="#ef4444"
            strokeWidth="3"
            opacity="0.4"
          />
          {/* Evil angry lines */}
          <polygon points="28,34 50,42 34,44" fill="#ef4444" />
          <polygon points="92,34 70,42 86,44" fill="#ef4444" />
          <circle cx="39" cy="46" r="6" fill="#1e293b" />
          <circle cx="81" cy="46" r="6" fill="#1e293b" />
          {/* Smirk grin */}
          <path
            d="M44 75 Q60 88 76 75"
            stroke="#1e293b"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Plastic hazard horns */}
          <path
            d="M35 24 Q18 4 14 16"
            stroke="#f87171"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M85 24 Q102 4 106 16"
            stroke="#f87171"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );
    case "💀": // Deflated Monster
      return (
        <svg
          className="w-24 h-24 drop-shadow-md"
          viewBox="0 0 120 120"
          fill="none"
        >
          <path
            d="M60 44 C35 46 22 58 22 82 C30 90 90 90 98 82 C98 58 85 46 60 44 Z"
            fill="#94a3b8"
            stroke="#475569"
            strokeWidth="4"
          />
          {/* Dead cross eyes */}
          <path
            d="M35 58 L45 68 M45 58 L35 68"
            stroke="#334155"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M75 58 L85 68 M85 58 L75 68"
            stroke="#334155"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <line
            x1="45"
            y1="76"
            x2="75"
            y2="76"
            stroke="#334155"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function TarikTambang({ onClose }: { onClose: () => void }) {
  const { addXP } = useStore();
  const [level, setLevel] = useState<"mudah" | "sedang" | "sulit">("mudah");
  const [ropePos, setRopePos] = useState(50); // 0 corresponds to Sowie win, 100 to Monster win
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showCountdown, setShowCountdown] = useState<number | null>(null);
  const [winner, setWinner] = useState<"sowie" | "raksasa" | null>(null);
  const [pullEffect, setPullEffect] = useState<string | null>(null);
  const [sowieFace, setSowieFace] = useState("🦉");
  const [monsterFace, setMonsterFace] = useState("👿");
  const pullCount = useRef(0);

  // Speed constants based on difficulty
  const getMonsterPullSpeed = () => {
    switch (level) {
      case "mudah":
        return 0.28;
      case "sedang":
        return 0.52;
      case "sulit":
        return 0.85;
    }
  };

  // Start Level with Countdown
  const startLevel = (selectedLvl = level) => {
    setLevel(selectedLvl);
    setRopePos(50);
    setIsGameOver(false);
    setWinner(null);
    setSowieFace("🦉");
    setMonsterFace("👿");
    pullCount.current = 0;

    // Trigger 3, 2, 1 Countdown
    setShowCountdown(3);
  };

  useEffect(() => {
    if (showCountdown === null) return;
    if (showCountdown > 0) {
      const timer = setTimeout(() => setShowCountdown(showCountdown - 1), 750);
      return () => clearTimeout(timer);
    } else {
      setShowCountdown(null);
      setIsPlaying(true);
    }
  }, [showCountdown]);

  // Monster pulling loop
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const pullInterval = setInterval(() => {
      setRopePos((prev) => Math.min(100, prev + getMonsterPullSpeed()));
    }, 30);

    return () => clearInterval(pullInterval);
  }, [isPlaying, isGameOver, level]);

  // Face updates based on ropePos
  useEffect(() => {
    if (ropePos > 70) {
      setSowieFace("😭");
      setMonsterFace("😈");
    } else if (ropePos < 30) {
      setSowieFace("🦉");
      setMonsterFace("😫");
    } else {
      setSowieFace("🦉");
      setMonsterFace("👿");
    }
  }, [ropePos]);

  // Win/Loss check based on ropePos
  useEffect(() => {
    if (!isPlaying || isGameOver) return;
    if (ropePos >= 96) {
      endTheGame("raksasa");
    } else if (ropePos <= 4) {
      endTheGame("sowie");
    }
  }, [ropePos, isPlaying, isGameOver]);

  // Keyboard spaces to pull
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        handleUserPull();
      }
    };

    if (isPlaying && !isGameOver) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPlaying, isGameOver]);

  const handleUserPull = () => {
    if (!isPlaying || isGameOver) return;

    pullCount.current += 1;
    setRopePos((prev) => Math.max(0, prev - 4.5));

    // Animate texts like "Hup!", "Tarik!"
    const texts = ["TARIK!", "HUP!", "KUAT!", "AYO!", "SOWIE!"];
    const randomTxt = texts[Math.floor(Math.random() * texts.length)];
    setPullEffect(randomTxt);
    setSowieFace("🦉");

    setTimeout(() => setPullEffect(null), 300);
  };

  const endTheGame = (gameWinner: "sowie" | "raksasa") => {
    setIsPlaying(false);
    setIsGameOver(true);
    setWinner(gameWinner);

    if (gameWinner === "sowie") {
      setSowieFace("🦉");
      setMonsterFace("💀");

      // Calculate XP
      const baseXP = level === "mudah" ? 40 : level === "sedang" ? 60 : 100;
      addXP(baseXP, `Menang Tarik Tambang Level: ${level}`);
    } else {
      setSowieFace("😭");
      setMonsterFace("😈");
      addXP(10, `Mencoba Tarik Tambang`);
    }
  };

  return (
    <div className="bg-gradient-to-b from-sky-100 via-emerald-50 to-white min-h-[550px] rounded-[32px] border-4 border-emerald-400 p-6 md:p-8 relative shadow-2xl overflow-hidden font-sans select-none">
      {/* Background Decor */}
      <div className="absolute -left-20 -top-20 w-48 h-48 rounded-full bg-emerald-200/40 blur-2xl pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-orange-200/40 blur-2xl pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 relative z-10 border-b-2 border-emerald-100 pb-4">
        <button
          onClick={onClose}
          className="flex items-center gap-2 bg-white hover:bg-slate-100 text-emerald-800 font-bold px-4 py-2.5 rounded-2xl active:scale-95 transition-all shadow-[0_4px_0_#d1fae5] border-2 border-emerald-200"
        >
          <ArrowLeft size={18} /> Kembali
        </button>
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-black text-emerald-900 flex items-center justify-center gap-2 drop-shadow-sm">
            🪢 Tarik Tambang Sowie{" "}
            <Sparkles size={24} className="text-amber-400 animate-pulse" />
          </h1>
          <p className="text-emerald-700 font-extrabold text-sm mt-0.5">
            Bantu Sowie menarik Raksasa Sampah Plastik!
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-900/10 p-1.5 rounded-2xl border border-emerald-200">
          {["mudah", "sedang", "sulit"].map((lvl) => (
            <button
              key={lvl}
              onClick={() => startLevel(lvl as any)}
              className={`px-3 py-1.5 rounded-xl font-extrabold text-xs capitalize transition-all ${level === lvl ? "bg-emerald-600 text-white shadow-md scale-105" : "text-emerald-800 hover:bg-emerald-50"}`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Play Game Environment / Stage */}
      <div className="relative bg-white/90 border-4 border-emerald-100 rounded-[36px] p-6 shadow-xl max-w-4xl mx-auto flex flex-col justify-between h-[360px] overflow-hidden z-10">
        {/* Sky / Clouds aesthetics */}
        <div className="absolute top-4 left-6 text-sky-200 text-5xl">☁️</div>
        <div className="absolute top-12 right-12 text-sky-200 text-4xl">☁️</div>

        {/* Tug-of-War Gauge / Progress bar */}
        <div className="w-full bg-slate-100 h-10 rounded-full border-4 border-slate-700 p-1 relative shadow-inner">
          {/* Middle line separator */}
          <div className="absolute left-1/2 top-0 bottom-0 w-2.5 bg-slate-700 opacity-60 z-10 transform -translate-x-1/2" />

          {/* Tug Track Color indicators */}
          <div className="absolute top-0 bottom-0 left-0 right-1/2 bg-emerald-100 rounded-l-full pointer-events-none" />
          <div className="absolute top-0 bottom-0 left-1/2 right-0 bg-red-100 rounded-r-full pointer-events-none" />

          {/* Winning Indicator Box */}
          <motion.div
            animate={{ left: `${ropePos}%` }}
            transition={{ type: "tween", duration: 0.1 }}
            className="absolute top-[-4px] bottom-[-4px] w-12 rounded-2xl bg-amber-400 border-4 border-slate-800 shadow-md flex items-center justify-center transform -translate-x-1/2 z-20"
          >
            <span className="text-lg">🤝</span>
          </motion.div>
        </div>

        {/* Tug characters landscape */}
        <div className="flex justify-between items-center px-4 md:px-12 relative h-48 w-full mt-2">
          {/* LEFT: SOWIE SIDE */}
          <motion.div
            animate={{
              x: isPlaying ? [0, -10, 0] : 0,
              scale: isPlaying ? [1, 1.05, 1] : 1,
            }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="flex flex-col items-center select-none"
          >
            <div className="filter drop-shadow-[0_12px_12px_rgba(34,197,94,0.35)] select-none">
              {renderTarikCharacter(sowieFace)}
            </div>
            <span className="bg-emerald-600 text-white font-black text-xs px-3 py-1 rounded-full shadow-md mt-2">
              Sowie Owl
            </span>
          </motion.div>

          {/* ROPE DESIGN LAYOUT */}
          <div className="absolute left-[16%] right-[16%] top-[38%] h-3 bg-amber-800 border-2 border-amber-950 shadow-inner z-0 rounded-full">
            {/* Hanging flag in the center representing the current position */}
            <motion.div
              animate={{ left: `${ropePos}%` }}
              transition={{ type: "tween", duration: 0.1 }}
              className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2 w-6 h-10 bg-red-600 border-2 border-red-800 rounded-b shadow-md"
            />
          </div>

          {/* RIGHT: MONSTER SIDE */}
          <motion.div
            animate={{
              x: isPlaying ? [0, 10, 0] : 0,
              scale: isPlaying ? [1, 1.04, 1] : 1,
            }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="flex flex-col items-center select-none"
          >
            <div className="filter drop-shadow-[0_12px_12px_rgba(239,68,68,0.35)] select-none">
              {renderTarikCharacter(monsterFace)}
            </div>
            <span className="bg-red-500 text-white font-black text-xs px-3 py-1 rounded-full shadow-md mt-2">
              Limbah Plastik
            </span>
          </motion.div>
        </div>

        {/* Action instruction / countdown wrapper */}
        <div className="flex flex-col items-center h-16 justify-center">
          {isPlaying && (
            <div className="text-emerald-800 font-extrabold text-sm md:text-base animate-pulse">
              🚀 Tekan{" "}
              <kbd className="bg-slate-200 border border-slate-400 px-2.5 py-1 rounded-lg text-emerald-950 shadow font-mono font-black">
                SPASI
              </kbd>{" "}
              atau Klik tombol{" "}
              <span className="text-emerald-600 font-black">TARIK</span>{" "}
              berkali-kali!
            </div>
          )}

          {/* Floating Action Text feedback */}
          <AnimatePresence>
            {pullEffect && (
              <motion.div
                initial={{ opacity: 0, y: 15, scale: 0.8 }}
                animate={{ opacity: 1, y: -25, scale: 1.2 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute text-5xl font-black text-amber-500 drop-shadow-[0_4px_10px_rgba(245,158,11,0.5)] z-30"
              >
                {pullEffect}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Button Controls Container */}
      <div className="flex justify-center mt-6 z-10 relative">
        {!isPlaying && !isGameOver && showCountdown === null && (
          <button
            onClick={() => startLevel()}
            className="bg-amber-400 hover:bg-amber-500 text-amber-950 text-xl font-black px-12 py-5 rounded-[24px] shadow-[0_8px_0_#b45309] active:translate-y-2 active:shadow-none transition-transform"
          >
            Mulai Tarik! 🪢
          </button>
        )}

        {isPlaying && (
          <button
            onClick={handleUserPull}
            className="bg-red-500 hover:bg-red-600 text-white text-3xl font-black w-44 h-44 rounded-full border-8 border-white shadow-2xl flex flex-col items-center justify-center cursor-pointer active:scale-95 transition-all outline-none"
            style={{
              boxShadow:
                "0 12px 30px rgba(239, 68, 68, 0.4), inset 0 2px 8px rgba(255,255,255,0.4)",
            }}
          >
            <span>TARIK!</span>
            <span className="text-sm font-extrabold tracking-widest text-red-100 opacity-80 mt-1">
              HUP PP!
            </span>
          </button>
        )}
      </div>

      {/* Start Countdown Overlay */}
      <AnimatePresence>
        {showCountdown !== null && (
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-md flex items-center justify-center z-50 rounded-[32px]">
            <motion.div
              key={showCountdown}
              initial={{ scale: 0.3, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 2, opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="text-white text-8xl md:text-9xl font-black drop-shadow-[0_8px_16px_rgba(255,255,255,0.35)]"
            >
              {showCountdown > 0 ? showCountdown : "MULAI!"}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Game Over Modal / Panel */}
      <AnimatePresence>
        {isGameOver && (
          <div className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 rounded-[32px]">
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-6 md:p-8 rounded-[38px] border-4 border-emerald-300 shadow-2xl max-w-sm w-full text-center"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4 border-4 border-amber-300 animate-bounce">
                <Trophy size={42} />
              </div>

              {winner === "sowie" ? (
                <>
                  <h3 className="text-2xl font-black text-emerald-900 mb-2">
                    🎉 Victory! Menang!
                  </h3>
                  <p className="text-slate-600 font-bold mb-4">
                    Kamu berhasil membantu Sowie menarik Raksasa Limbah Plastik
                    langsung ke Tong Daur Ulang!
                  </p>
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-emerald-800 font-extrabold text-xs">
                      Poin Sowie Berhasil Ditambah:
                    </span>
                    <span className="text-3xl font-black text-emerald-600 flex items-center gap-1 mt-1">
                      <Star
                        className="fill-amber-400 text-amber-400 fill-current"
                        size={24}
                      />{" "}
                      +{level === "mudah" ? 40 : level === "sedang" ? 60 : 100}{" "}
                      XP
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-black text-rose-500 mb-2">
                    😭 Sowie Terjatuh!
                  </h3>
                  <p className="text-slate-600 font-bold mb-4">
                    Limbah plastik terlalu kuat kali ini! Jangan menyerah,
                    bangun semangat barumu dan tarik lagi!
                  </p>
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-emerald-850 font-extrabold text-xs">
                      Poin Semangat:
                    </span>
                    <span className="text-2xl font-black text-emerald-600 flex items-center gap-1 mt-1">
                      <Star
                        size={20}
                        className="fill-current text-emerald-500"
                      />{" "}
                      +10 XP
                    </span>
                  </div>
                </>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => startLevel()}
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl transition-all shadow-[0_6px_0_#047857] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} /> Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-4 rounded-2xl border-2 border-slate-200 transition-all shadow-[0_4px_0_#cbd5e1] active:translate-y-1 active:shadow-none"
                >
                  Keluar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
