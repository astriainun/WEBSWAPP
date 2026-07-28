import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import {
  ArrowLeft,
  RotateCcw,
  Trophy,
  Sparkles,
  MapPin,
  Wind,
} from "lucide-react";

type TrashItem = {
  id: string;
  type: "botol" | "plastik" | "kertas" | "kaca" | "organik";
  x: number;
  y: number;
  rotation: number;
  scale: number;
  color: string;
  isCleaned: boolean;
};

// SVG shapes that look 2.5D with gradients
const renderTrashShape = (type: string, color: string) => {
  switch (type) {
    case "botol":
      return (
        <svg
          viewBox="0 0 40 80"
          className="w-full h-full drop-shadow-md"
          style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.25))" }}
        >
          <rect x="12" y="5" width="16" height="15" rx="3" fill="#94a3b8" />
          <rect x="8" y="20" width="24" height="55" rx="8" fill={color} />
          <path
            d="M 8 30 Q 20 40 32 30"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 12 20 L 12 75"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );
    case "plastik":
      return (
        <svg
          viewBox="0 0 60 50"
          className="w-full h-full drop-shadow-md"
          style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.2))" }}
        >
          <path
            d="M 10 20 Q 30 5 50 20 Q 55 35 45 45 Q 30 50 15 45 Q 5 35 10 20 Z"
            fill={color}
          />
          <path
            d="M 15 25 Q 30 15 45 25"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M 25 20 L 35 40"
            stroke="rgba(0,0,0,0.1)"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );
    case "kertas":
      return (
        <svg
          viewBox="0 0 50 50"
          className="w-full h-full drop-shadow-md"
          style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.2))" }}
        >
          <path d="M 10 10 L 40 15 L 45 40 L 15 45 Z" fill={color} />
          <path
            d="M 15 15 Q 25 10 35 20 Q 40 30 30 40 Q 20 45 15 35 Z"
            fill="rgba(0,0,0,0.05)"
          />
          <line
            x1="20"
            y1="20"
            x2="35"
            y2="22"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="18"
            y1="28"
            x2="30"
            y2="30"
            stroke="rgba(0,0,0,0.2)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "kaca":
      return (
        <svg
          viewBox="0 0 40 60"
          className="w-full h-full drop-shadow-md"
          style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.25))" }}
        >
          <polygon points="10,60 30,60 35,20 25,5 15,5 5,20" fill={color} />
          <polygon points="15,5 25,5 20,15" fill="rgba(255,255,255,0.5)" />
          <path
            d="M 10 25 L 15 55"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 5 20 L 35 20"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="2"
          />
        </svg>
      );
    case "organik":
    default:
      return (
        <svg
          viewBox="0 0 50 60"
          className="w-full h-full drop-shadow-md"
          style={{ filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.2))" }}
        >
          <path
            d="M 25 50 Q 5 40 10 20 Q 25 5 40 20 Q 45 40 25 50 Z"
            fill={color}
          />
          <path
            d="M 25 5 Q 30 15 25 25"
            stroke="#4d7c0f"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M 15 20 Q 25 15 30 25"
            stroke="#84cc16"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
  }
};

const generateTrash = (count: number): TrashItem[] => {
  const types: Array<{ type: TrashItem["type"]; colors: string[] }> = [
    { type: "botol", colors: ["#38bdf8", "#0ea5e9", "#7dd3fc"] },
    { type: "plastik", colors: ["#ef4444", "#f87171", "#fbbf24", "#fcd34d"] },
    { type: "kertas", colors: ["#f1f5f9", "#e2e8f0", "#cbd5e1"] },
    { type: "kaca", colors: ["#10b981", "#34d399", "#6ee7b7"] },
    { type: "organik", colors: ["#65a30d", "#84cc16", "#a3e635"] },
  ];

  return Array.from({ length: count }).map((_, i) => {
    const t = types[Math.floor(Math.random() * types.length)];
    const color = t.colors[Math.floor(Math.random() * t.colors.length)];

    // Spread them more organically over the circular island
    const radius = 35 + Math.random() * 35; // 35% to 70% from center
    const angle = Math.random() * Math.PI * 2;
    const x = 50 + radius * Math.cos(angle);
    const y = 50 + radius * Math.sin(angle) * 0.6; // Flatten circle for perspective

    return {
      id: `trash-${i}`,
      type: t.type,
      x,
      y,
      rotation: Math.random() * 360,
      scale: 0.6 + Math.random() * 0.6,
      color,
      isCleaned: false,
    };
  });
};

export function EcoAdventure({ onClose }: { onClose: () => void }) {
  const { addXP } = useStore();
  const [level, setLevel] = useState(1);
  const [items, setItems] = useState<TrashItem[]>([]);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    initLevel(1);
  }, []);

  const initLevel = (lvl: number) => {
    const count = 10 + lvl * 5;
    setItems(generateTrash(count));
    setLevel(lvl);
    setGameOver(false);
  };

  const handleClean = (id: string, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();

    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isCleaned: true } : item,
      ),
    );
    setScore((s) => s + 10);

    // Check if level clear
    setItems((prev) => {
      const allClean = prev.every((item) =>
        item.id === id ? true : item.isCleaned,
      );
      if (allClean) {
        setTimeout(() => {
          if (level < 5) {
            initLevel(level + 1);
          } else {
            handleWin();
          }
        }, 800);
      }
      return prev;
    });
  };

  const handleWin = () => {
    setGameOver(true);
    const totalScore = score + 10; // Final score update
    addXP(Math.round(totalScore / 10), "Menang Eco Adventure");
  };

  const remaining = items.filter((i) => !i.isCleaned).length;

  if (!gameStarted) {
    return (
      <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-b from-sky-300 via-sky-200 to-sky-100 shadow-xl border-4 border-white h-[650px] relative flex flex-col">
        <button
          onClick={onClose}
          className="absolute z-20 top-4 left-4 bg-white/80 hover:bg-white text-slate-700 p-3 rounded-full transition-all shadow-md"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center relative z-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6 relative"
          >
            <div className="w-32 h-32 bg-sky-100 rounded-full flex items-center justify-center border-4 border-white shadow-lg mx-auto">
              <MapPin size={64} className="text-emerald-500" />
            </div>
            <div className="absolute -top-4 -right-4 w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center border-4 border-white shadow shadow-white">
              <Sparkles size={24} className="text-white" />
            </div>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl font-black text-sky-900 mb-4 drop-shadow-sm">
            Eco Adventure
          </h1>
          <p className="text-lg text-sky-800 font-bold max-w-md mx-auto mb-8 bg-white/40 p-4 rounded-2xl border border-white">
            Sebuah pulau indah terapung di laut lepas, namun sayang pulau ini
            penuh dengan sampah!
            <br />
            <br />
            Misi kamu: Ketuk setiap sampah untuk membersihkan pulau dan
            selamatkan ekosistem!
          </p>
          <button
            onClick={() => setGameStarted(true)}
            className="bg-emerald-500 hover:bg-emerald-400 text-white text-xl font-black py-4 px-12 rounded-full shadow-[0_6px_0_#059669] hover:shadow-[0_2px_0_#059669] hover:translate-y-1 transition-all"
          >
            Mulai Bersihkan!
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-b from-sky-400 via-sky-300 to-sky-600 shadow-xl border-4 border-white h-[650px] relative flex flex-col user-select-none touch-none">
      {/* Header */}
      <div className="absolute z-20 top-0 inset-x-0 p-4 flex items-start justify-between pointer-events-none">
        <button
          onClick={onClose}
          className="bg-white hover:bg-slate-50 text-slate-700 p-3 rounded-full transition-all shadow-md pointer-events-auto"
        >
          <ArrowLeft size={24} />
        </button>
        <div className="flex gap-4 items-center">
          <div className="bg-white/90 px-4 py-2 rounded-2xl shadow-md border-2 border-slate-100 flex items-center gap-2">
            <div className="bg-sky-100 p-1.5 rounded-xl">
              <MapPin size={20} className="text-sky-600" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-wide">
                Level
              </div>
              <div className="text-xl font-black text-slate-800 leading-none">
                {level}/5
              </div>
            </div>
          </div>
          <div className="bg-white/90 px-4 py-2 rounded-2xl shadow-md border-2 border-slate-100 flex items-center gap-2">
            <div className="bg-emerald-100 p-1.5 rounded-xl">
              <Wind size={20} className="text-emerald-600" />
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-wide">
                Tersisa
              </div>
              <div className="text-xl font-black text-slate-800 leading-none">
                {remaining}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="flex-1 relative overflow-hidden">
        {/* Sea Background Elements */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%">
            <pattern
              id="waves"
              x="0"
              y="0"
              width="100"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 20 Q 25 10, 50 20 T 100 20"
                fill="none"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </pattern>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#waves)" />
          </svg>
        </div>

        {/* The Island */}
        <div className="absolute inset-0 flex items-center justify-center p-8 pb-16">
          <div className="relative w-full max-w-[700px] aspect-square max-h-[80%] rounded-[40%] bg-gradient-to-tr from-emerald-500 via-emerald-400 to-lime-300 shadow-[0_20px_0_#065f46,0_30px_50px_rgba(0,0,0,0.4)] border-4 border-emerald-300 transform scale-y-75 perspective-[1000px] flex items-center justify-center">
            {/* Island Inner Detail */}
            <div className="absolute inset-4 rounded-[40%] bg-emerald-500/20 border-2 border-dashed border-emerald-200/50"></div>

            {/* Trash Items container (Undo scale-y, instead use percentage positioning) */}
            <div className="absolute inset-0 pointer-events-none transform scale-y-125">
              <AnimatePresence>
                {items.map(
                  (item) =>
                    !item.isCleaned && (
                      <motion.div
                        key={item.id}
                        layoutId={item.id}
                        initial={{ opacity: 0, scale: 0, y: -50 }}
                        animate={{ opacity: 1, scale: item.scale, y: 0 }}
                        exit={{
                          opacity: 0,
                          scale: 1.5,
                          y: -100,
                          filter: "blur(10px)",
                          transition: { duration: 0.3 },
                        }}
                        className="absolute pointer-events-auto cursor-pointer drop-shadow-xl hover:brightness-110 active:brightness-90 transition-all origin-bottom"
                        style={{
                          left: `${item.x}%`,
                          top: `${item.y}%`,
                          width: "40px",
                          height: "40px",
                          transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
                          zIndex: Math.floor(item.y * 10),
                        }}
                        onClick={(e) => handleClean(item.id, e)}
                        onPointerDown={(e) => handleClean(item.id, e)} // for better touch response
                      >
                        {renderTrashShape(item.type, item.color)}
                      </motion.div>
                    ),
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Game Over / Win Overlay */}
      <AnimatePresence>
        {gameOver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 z-50 bg-sky-900/80 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full text-center shadow-2xl relative border-4 border-emerald-400 overflow-hidden"
            >
              <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-emerald-100 to-white -z-10" />

              <div className="w-24 h-24 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-white shadow-lg relative">
                <Trophy size={48} className="text-white" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute inset-[-10px] border-[3px] border-amber-300/50 rounded-full border-dashed"
                />
              </div>

              <h2 className="text-3xl font-black text-slate-800 mb-2">
                Pulau Bersih!
              </h2>
              <p className="text-slate-600 font-bold mb-6">
                Kamu telah berhasil membersihkan Pulau Sampah.
              </p>

              <div className="bg-slate-50 rounded-2xl p-4 mb-8">
                <div className="text-sm font-bold text-slate-500 mb-1">
                  Skor Akhir
                </div>
                <div className="text-3xl font-black text-emerald-600">
                  {score} XP
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    initLevel(1);
                    setScore(0);
                  }}
                  className="flex-1 py-3 rounded-xl font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} /> Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl font-bold bg-emerald-500 text-white hover:bg-emerald-400 transition-colors shadow-md shadow-emerald-500/20"
                >
                  Kembali
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
