import { useEffect, useRef, useState } from "react";
import { useGameStore } from "../store/gameStore";
import { useStore } from "../../store";
import { useNavigate } from "react-router";
import {
  ChevronLeft,
  Sparkles,
  RotateCcw,
  Clock,
  Star,
  Heart,
  HeartOff,
  Trophy,
  ArrowRight
} from "lucide-react";
import { ITEMS, TrashItem } from "../data/items";

type Drop = {
  id: number;
  x: number;
  y: number;
  item: TrashItem;
  speed: number;
};

const W = 360;
const H = 480;
const BIN_W = 100;

export default function EcoSortPlay() {
  const { addScore, setLevel, level, lives, score, loseLife, resetGame } = useGameStore();
  const { addXP } = useStore();
  const navigate = useNavigate();

  const [drops, setDrops] = useState<Drop[]>([]);
  const [binX, setBinX] = useState(W / 2 - BIN_W / 2);
  const activeCategory = level === 1 ? "organik" : level === 2 ? "anorganik" : "b3";
  
  const [time, setTime] = useState(60);
  const [done, setDone] = useState(false);
  const idRef = useRef(0);
  const arenaRef = useRef<HTMLDivElement>(null);
  const gameSyncRef = useRef({ scoreDelta: 0, missedCount: 0 });

  // Initialize game
  useEffect(() => {
    resetGame();
  }, [resetGame]);

  // Spawner
  useEffect(() => {
    if (done || lives <= 0) return;
    const spawnRate = Math.max(600, 1500 - Math.floor(score / 50) * 150);
    const spawn = setInterval(() => {
      const it = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      idRef.current++;
      setDrops((d) => [
        ...d,
        {
          id: idRef.current,
          x: Math.random() * (W - 50),
          y: -40,
          item: it,
          speed: 2 + Math.random() * 1.5 + (score / 100),
        },
      ]);
    }, spawnRate);
    return () => clearInterval(spawn);
  }, [done, lives, score]);

  // Game Loop
  useEffect(() => {
    if (done || lives <= 0) return;
    const tick = setInterval(() => {
      setDrops((cur) => {
        const next: Drop[] = [];
        let scoreDelta = 0;
        let missedCount = 0;
        
        for (const d of cur) {
          const ny = d.y + d.speed * 2.5; // fall speed
          if (ny >= H - 60) {
            // Check capture
            const inBin = d.x + 30 >= binX && d.x <= binX + BIN_W;

            if (inBin) {
              if (d.item.category === activeCategory) {
                scoreDelta += 10;
              } else {
                missedCount += 1; // Wrong item caught!
              }
            } else {
              if (d.item.category === activeCategory) {
                missedCount += 1; // Missed target item!
              }
            }
            continue;
          }
          next.push({ ...d, y: ny });
        }
        
        if (scoreDelta > 0 || missedCount > 0) {
          gameSyncRef.current.scoreDelta += scoreDelta;
          gameSyncRef.current.missedCount += missedCount;
        }
        
        return next;
      });
    }, 30);
    return () => clearInterval(tick);
  }, [done, lives, binX, activeCategory]);

  // Game Store Sync Loop
  useEffect(() => {
    if (done || lives <= 0) return;
    const syncTick = setInterval(() => {
      if (gameSyncRef.current.scoreDelta > 0) {
        addScore(gameSyncRef.current.scoreDelta);
        gameSyncRef.current.scoreDelta = 0;
      }
      if (gameSyncRef.current.missedCount > 0) {
        for (let i = 0; i < gameSyncRef.current.missedCount; i++) loseLife();
        gameSyncRef.current.missedCount = 0;
      }
    }, 100);
    return () => clearInterval(syncTick);
  }, [done, lives, addScore, loseLife]);

  // Timer
  useEffect(() => {
    if (done || lives <= 0) {
      if (lives <= 0 && !done) {
         setDone(true);
         addXP(Math.floor(score / 2), "Eco Sort - Hujan Sampah");
      }
      return;
    }
    if (time <= 0) {
      setDone(true);
      addXP(Math.floor(score / 2), "Eco Sort - Hujan Sampah");
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, lives, done, score, addXP]);

  function handlePointerMove(e: React.PointerEvent | React.TouchEvent) {
    if (!arenaRef.current) return;
    const r = arenaRef.current.getBoundingClientRect();
    let clientX = 0;
    if ("touches" in e) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = (e as React.PointerEvent).clientX;
    }
    const x = clientX - r.left - BIN_W / 2;
    setBinX(Math.max(0, Math.min(W - BIN_W, x)));
  }

  function handleReset() {
    setDrops([]);
    setTime(60);
    setDone(false);
    setBinX(W / 2 - BIN_W / 2);
    gameSyncRef.current = { scoreDelta: 0, missedCount: 0 };
    resetGame();
  }

  function handleNextLevel() {
    setLevel(level + 1);
    setDrops([]);
    setTime(60);
    setDone(false);
    setBinX(W / 2 - BIN_W / 2);
    gameSyncRef.current = { scoreDelta: 0, missedCount: 0 };
    // Keep score and lives for next level, or you could add a life if you want
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-teal-50 flex flex-col items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Glassmorphism Background Decor */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 w-40 h-40 bg-emerald-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-teal-300 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-lg bg-white/40 backdrop-blur-3xl rounded-full opacity-50" />
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/ecosort")}
        className="absolute top-6 left-6 z-50 flex items-center gap-2 px-4 py-2 rounded-full shadow-md bg-white/80 text-emerald-800 backdrop-blur-sm border border-emerald-100 font-bold hover:bg-white transition-all"
      >
        <ChevronLeft size={20} /> Kembali
      </button>

      <div className="relative z-10 w-full max-w-md bg-white/60 backdrop-blur-xl rounded-[36px] shadow-2xl border-4 border-white p-4 pb-6 mt-12">
        {/* Header HUD */}
        <div className="flex justify-between items-center mb-4 bg-white/80 rounded-2xl p-3 shadow-sm border border-emerald-50">
          <div className="flex flex-col items-center px-2">
            <span className="text-[10px] uppercase font-black text-emerald-700/70">Waktu</span>
            <span className="text-xl font-black text-amber-500 flex items-center gap-1"><Clock size={16} />{time}s</span>
          </div>
          <div className="flex flex-col items-center px-2 border-x border-emerald-100">
            <span className="text-[10px] uppercase font-black text-emerald-700/70">Level {level}</span>
            <span className="text-xl font-black text-sky-500 flex items-center gap-1"><Star size={16} />{score}</span>
          </div>
          <div className="flex flex-col items-center px-2">
            <span className="text-[10px] uppercase font-black text-emerald-700/70">Nyawa</span>
            <div className="flex items-center gap-0.5 text-rose-500 h-7">
              {Array.from({ length: Math.max(0, lives) }).map((_, i) => (
                <Heart key={i} size={16} fill="currentColor" />
              ))}
              {lives <= 0 && <span className="text-sm font-bold">Habis</span>}
            </div>
          </div>
        </div>

        {/* Level Objective Info */}
        <div className="mb-4 text-center bg-white/80 p-3 rounded-2xl border border-emerald-100 shadow-sm">
          <p className="text-sm font-bold text-slate-700">
            Tangkap sampah <span className={`uppercase font-black ${activeCategory === 'organik' ? 'text-emerald-600' : activeCategory === 'anorganik' ? 'text-amber-500' : 'text-rose-500'}`}>{activeCategory}</span> saja!
          </p>
          <p className="text-xs text-slate-500 mt-1">Hindari jenis sampah lainnya.</p>
        </div>

        {/* Game Arena */}
        <div
          ref={arenaRef}
          onPointerMove={handlePointerMove}
          onTouchMove={handlePointerMove}
          className="relative mx-auto bg-gradient-to-b from-sky-100/50 to-emerald-50/50 rounded-3xl border-2 border-white/80 overflow-hidden shadow-inner touch-none backdrop-blur-sm"
          style={{ width: "100%", maxWidth: W, height: H }}
        >
          {/* Falling items */}
          {drops.map((d) => (
            <div
              key={d.id}
              className="absolute select-none pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-all flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm p-2 rounded-xl shadow-sm border border-white/40"
              style={{
                left: d.x + 24,
                top: d.y + 24,
                transition: "top 30ms linear",
                width: 60,
              }}
            >
              <div 
                className="w-16 h-16 flex items-center justify-center mb-1 text-4xl"
              >
                {d.item.emoji}
              </div>
              <span className="text-[9px] font-black leading-tight text-center text-slate-700 line-clamp-2">
                {d.item.name}
              </span>
            </div>
          ))}

          {/* Catcher Bin */}
          <div
            className={`absolute bottom-3 rounded-2xl border-4 border-white flex flex-col justify-end items-center text-white font-extrabold pb-2 select-none shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${activeCategory === "organik" ? "bg-gradient-to-b from-emerald-400 to-emerald-600" : activeCategory === "anorganik" ? "bg-gradient-to-b from-amber-400 to-amber-600" : "bg-gradient-to-b from-rose-400 to-rose-600"} cursor-grab active:cursor-grabbing`}
            style={{
              left: binX,
              width: BIN_W,
              height: 60,
            }}
          >
            <div className="absolute top-0 inset-x-0 h-2 bg-black/10 rounded-full m-1" />
            <span className="text-xs uppercase tracking-wider drop-shadow-md">
              {activeCategory}
            </span>
          </div>

          {/* Game Over / Win Overlay */}
          {done && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-md grid place-items-center z-20">
              <div className="text-center p-6 bg-white rounded-3xl shadow-2xl border border-emerald-100 max-w-[260px]">
                <div className="flex justify-center mb-4 text-emerald-500 animate-bounce">
                  {lives > 0 ? (
                    level < 3 ? <Sparkles size={64} className="text-amber-400" /> : <Trophy size={64} />
                  ) : <div className="text-rose-500"><HeartOff size={64} /></div>}
                </div>
                <div className="text-emerald-950 text-2xl font-black mb-1">
                  {lives > 0 ? (level < 3 ? "Level Selesai!" : "Menang!") : "Game Over"}
                </div>
                <div className="text-slate-600 text-sm mb-6 font-medium">
                  {lives > 0 ? (level < 3 ? `Bagus sekali! Siap untuk Level ${level + 1}?` : "Kamu berhasil menyelesaikan semua level!") : "Jangan menyerah, coba lagi!"}
                  <br />
                  Skor kamu: <strong className="text-emerald-600 text-lg">{score}</strong>
                </div>

                <div className="flex flex-col gap-3">
                  {lives > 0 && level < 3 ? (
                    <button
                      onClick={handleNextLevel}
                      className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-black rounded-xl py-3 flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-transform"
                    >
                      Lanjut Level {level + 1} <ArrowRight size={18} />
                    </button>
                  ) : (
                    <button
                      onClick={handleReset}
                      className="w-full bg-gradient-to-r from-emerald-400 to-teal-500 text-white font-black rounded-xl py-3 flex items-center justify-center gap-2 shadow-md hover:scale-105 transition-transform"
                    >
                      <RotateCcw size={18} /> Main Lagi
                    </button>
                  )}
                  <button
                    onClick={() => navigate("/ecosort")}
                    className="w-full bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl py-3 transition-colors"
                  >
                    Menu Utama
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

