import { useEffect, useRef, useState } from "react";
import { useStore } from "../../store";
import {
  RotateCcw,
  ArrowLeft,
  Leaf,
  Sparkles,
  Heart,
  Clock,
  Star,
  Trophy,
} from "lucide-react";

// Types for items
type ItemId =
  | "apple"
  | "banana"
  | "veggie"
  | "leaf"
  | "bottle"
  | "can"
  | "box"
  | "bag"
  | "battery";
type Drop = {
  id: number;
  x: number;
  y: number;
  itemId: ItemId;
  type: "organik" | "anorganik";
  speed: number;
};

// Handcrafted custom clean vector SVG components
function SVGAppleCore() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="appleFlesh" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" />
          <stop offset="65%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#ca8a04" />
        </radialGradient>
        <radialGradient id="appleSkin" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f87171" stopOpacity="0.4" />
          <stop offset="80%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>
      <path
        d="M50 30 C50 15 58 10 64 6"
        stroke="#78350f"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M30 35 C30 25 70 25 70 35 C64 42 36 42 30 35 Z"
        fill="url(#appleSkin)"
      />
      <path
        d="M42 35 C45 42 45 58 42 65 L58 65 C55 58 55 42 58 35 Z"
        fill="url(#appleFlesh)"
        stroke="#713f12"
        strokeWidth="1.5"
      />
      <circle cx="48" cy="46" r="3" fill="#854d0e" opacity="0.8" />
      <circle cx="53" cy="54" r="2" fill="#713f12" opacity="0.9" />
      <circle cx="47" cy="48" r="1.5" fill="#451a03" />
      <circle cx="52" cy="52" r="1.5" fill="#451a03" />
      <path
        d="M30 65 C36 58 64 58 70 65 C70 75 30 75 30 65 Z"
        fill="url(#appleSkin)"
      />
    </svg>
  );
}

function SVGBananaPeel() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bananaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="60%" stopColor="#eab308" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
      </defs>
      <path d="M50 20 L53 10 C50 8 47 8 45 12 L47 20 Z" fill="#422006" />
      <path
        d="M49 20 C42 40 20 60 10 65 C22 65 38 48 48 30 Z"
        fill="url(#bananaGrad)"
        stroke="#713f12"
        strokeWidth="1"
      />
      <path
        d="M51 20 C58 40 80 60 90 65 C78 65 62 48 52 30 Z"
        fill="url(#bananaGrad)"
        stroke="#713f12"
        strokeWidth="1"
      />
      <path
        d="M50 20 C46 38 40 70 54 85 C51 70 54 45 52 30 Z"
        fill="url(#bananaGrad)"
        stroke="#451a03"
        strokeWidth="1"
      />
      <circle cx="28" cy="50" r="3.5" fill="#422006" />
      <circle cx="70" cy="52" r="3" fill="#422006" />
    </svg>
  );
}

function SVGDecayingLeaf() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="decayLeafGrad" x1="0%" y1="0%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <path
        d="M15 80 C30 55 45 40 80 20 C70 45 50 75 15 80 Z"
        fill="url(#decayLeafGrad)"
        stroke="#451a03"
        strokeWidth="2.5"
      />
      <path
        d="M15 80 L73 24"
        stroke="#451a03"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="62"
        cy="38"
        r="4.5"
        fill="#e0f2fe"
        opacity="0.6"
        stroke="#451a03"
        strokeWidth="1"
      />
      <ellipse
        cx="42"
        cy="54"
        rx="3"
        ry="5"
        fill="#e0f2fe"
        opacity="0.6"
        stroke="#451a03"
        strokeWidth="1"
      />
    </svg>
  );
}

function SVGWiltedVeggie() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="vegGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="40%" stopColor="#22c55e" />
          <stop offset="85%" stopColor="#854d0e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>
      <path
        d="M30 75 C10 60 20 20 50 15 C80 10 90 50 70 75 C55 90 45 90 30 75 Z"
        fill="url(#vegGrad)"
        stroke="#165314"
        strokeWidth="2"
      />
      <path
        d="M35 70 C30 50 40 30 65 25"
        stroke="#4f801a"
        strokeWidth="2.5"
        fill="none"
      />
      <circle cx="56" cy="36" r="3" fill="#713f12" />
    </svg>
  );
}

function SVGCrushedBottle() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="plasticGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="80%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>
      <rect
        x="42"
        y="10"
        width="16"
        height="10"
        rx="3"
        fill="#2563eb"
        stroke="#1d4ed8"
        strokeWidth="1"
      />
      <path
        d="M35 30 L65 30 L60 42 L40 42 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      <path
        d="M40 42 L60 42 L48 58 L38 54 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      <path
        d="M38 54 L62 58 L65 80 C65 85 35 85 35 80 Z"
        fill="url(#plasticGrad)"
        stroke="#0284c7"
        strokeWidth="1.5"
      />
      <path
        d="M42 32 L40 40 L45 52 A2 2 0 0 1 45 68"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

function SVGCrushedCan() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="canMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fca5a5" />
          <stop offset="45%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      <ellipse
        cx="50"
        cy="18"
        rx="20"
        ry="6"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="1.5"
      />
      <path
        d="M30 18 C30 18 36 32 46 36 C34 44 32 58 48 64 C35 70 30 78 30 78 L70 78 C70 78 64 68 54 64 C66 56 68 40 52 36 C64 32 70 18 70 18 Z"
        fill="url(#canMetal)"
        stroke="#991b1b"
        strokeWidth="2"
      />
      <ellipse
        cx="50"
        cy="78"
        rx="20"
        ry="7"
        fill="#cbd5e1"
        stroke="#64748b"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SVGCrumpledBox() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="cardboard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>
      <path
        d="M15 35 L50 25 L50 65 L20 80 Z"
        fill="#b45309"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      <path
        d="M50 25 L85 35 L80 80 L50 65 Z"
        fill="url(#cardboard)"
        stroke="#78350f"
        strokeWidth="1.5"
      />
      <path
        d="M15 35 L40 45 L50 25"
        fill="#f59e0b"
        stroke="#78350f"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function SVGTornBag() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M28 35 C28 15 40 15 40 30"
        stroke="#94a3b8"
        strokeWidth="4.5"
        fill="none"
      />
      <path
        d="M60 35 C60 15 72 15 72 30"
        stroke="#cbd5e1"
        strokeWidth="4.5"
        fill="none"
      />
      <path
        d="M22 35 C25 30 75 30 78 35 C82 50 68 85 52 85 C32 85 18 55 22 35 Z"
        fill="#e2e8f0"
        stroke="#475569"
        strokeWidth="1.5"
      />
      <path
        d="M38 52 Q34 60 44 64"
        stroke="#475569"
        strokeWidth="1"
        fill="none"
      />
    </svg>
  );
}

function SVGRustedBattery() {
  return (
    <svg
      className="w-12 h-12 drop-shadow-md"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="35"
        y="25"
        width="30"
        height="50"
        rx="6"
        fill="#475569"
        stroke="#1e293b"
        strokeWidth="2.5"
      />
      <rect x="44" y="18" width="12" height="7" fill="#b45309" />
      {/* Rust rings */}
      <circle cx="50" cy="45" r="6" fill="#b45309" opacity="0.8" />
      <path
        d="M38 65 Q50 60 62 65"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function renderItem3D(itemId: ItemId) {
  switch (itemId) {
    case "apple":
      return <SVGAppleCore />;
    case "banana":
      return <SVGBananaPeel />;
    case "leaf":
      return <SVGDecayingLeaf />;
    case "veggie":
      return <SVGWiltedVeggie />;
    case "bottle":
      return <SVGCrushedBottle />;
    case "can":
      return <SVGCrushedCan />;
    case "box":
      return <SVGCrumpledBox />;
    case "bag":
      return <SVGTornBag />;
    case "battery":
      return <SVGRustedBattery />;
    default:
      return <SVGAppleCore />;
  }
}

const ITEMS: { itemId: ItemId; type: "organik" | "anorganik" }[] = [
  { itemId: "apple", type: "organik" },
  { itemId: "banana", type: "organik" },
  { itemId: "veggie", type: "organik" },
  { itemId: "leaf", type: "organik" },
  { itemId: "bottle", type: "anorganik" },
  { itemId: "can", type: "anorganik" },
  { itemId: "box", type: "anorganik" },
  { itemId: "bag", type: "anorganik" },
  { itemId: "battery", type: "anorganik" },
];

const W = 360;
const H = 400;
const BIN_W = 100;

export function HujanSampah({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [drops, setDrops] = useState<Drop[]>([]);
  const [binX, setBinX] = useState(W / 2 - BIN_W / 2);
  const [bin, setBin] = useState<"organik" | "anorganik">("organik");
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [time, setTime] = useState(45);
  const [done, setDone] = useState(false);
  const idRef = useRef(0);
  const arenaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) return;
    const spawn = setInterval(() => {
      const it = ITEMS[Math.floor(Math.random() * ITEMS.length)];
      idRef.current++;
      setDrops((d) => [
        ...d,
        {
          id: idRef.current,
          x: Math.random() * (W - 48),
          y: -40,
          itemId: it.itemId,
          type: it.type,
          speed: 1.8 + Math.random() * 1.8,
        },
      ]);
    }, 750);
    return () => clearInterval(spawn);
  }, [done]);

  useEffect(() => {
    if (done) return;
    const tick = setInterval(() => {
      setDrops((cur) => {
        const next: Drop[] = [];
        let scoreDelta = 0;
        let lifeDelta = 0;
        for (const d of cur) {
          const ny = d.y + d.speed * 4;
          if (ny >= H - 55) {
            // Check capture
            const inBin = d.x + 24 >= binX && d.x + 24 <= binX + BIN_W;
            if (inBin) {
              if (d.type === bin) scoreDelta += 1;
              else lifeDelta -= 1;
            } else {
              if (d.type === bin) lifeDelta -= 1;
            }
            continue;
          }
          next.push({ ...d, y: ny });
        }
        if (scoreDelta) setScore((s) => s + scoreDelta);
        if (lifeDelta) setLives((l) => l + lifeDelta);
        return next;
      });
    }, 40);
    return () => clearInterval(tick);
  }, [done, binX, bin]);

  useEffect(() => {
    if (done) return;
    if (time <= 0 || lives <= 0) {
      setDone(true);
      const reward = score * 8;
      addXP(reward, "Hujan Sampah 3D Cozy");
      if (score >= 12) addBadge("🌧️");
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, lives, done, score, addXP, addBadge]);

  function move(e: React.PointerEvent) {
    if (!arenaRef.current) return;
    const r = arenaRef.current.getBoundingClientRect();
    const x = e.clientX - r.left - BIN_W / 2;
    setBinX(Math.max(0, Math.min(W - BIN_W, x)));
  }

  function reset() {
    setDrops([]);
    setScore(0);
    setLives(3);
    setTime(45);
    setDone(false);
    setBinX(W / 2 - BIN_W / 2);
  }

  return (
    <div className="rounded-[36px] bg-gradient-to-b from-sky-100 via-emerald-50 to-white p-6 md:p-8 border-4 border-sky-300 shadow-2xl relative overflow-hidden font-sans max-w-lg mx-auto">
      {/* Background clouds pattern decor */}
      <div className="absolute top-2 left-4 w-12 h-6 rounded-full bg-white opacity-40 blur-[1px]" />
      <div className="absolute top-6 right-8 w-16 h-8 rounded-full bg-white opacity-40 blur-[2px]" />

      <div className="flex flex-col md:flex-row items-center justify-between mb-5 gap-3 border-b-2 border-dashed border-sky-200 pb-3">
        <div className="flex items-center gap-3">
          <div className="bg-sky-400 p-2.5 rounded-2xl text-white shadow-md">
            <svg className="w-8 h-8" viewBox="0 0 100 100" fill="none">
              <path
                d="M25 55 C20 55 15 48 18 40 C16 30 25 22 35 25 C40 15 58 15 65 24 C75 22 83 31 80 41 C85 48 80 55 74 55 Z"
                fill="#fff"
              />
              <line
                x1="35"
                y1="62"
                x2="33"
                y2="76"
                stroke="#fff"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              <line
                x1="50"
                y1="65"
                x2="48"
                y2="82"
                stroke="#fff"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <div className="text-emerald-950 font-black text-xl flex items-center gap-1">
              Hujan Sampah{" "}
              <Sparkles size={16} className="text-amber-400 animate-spin" />
            </div>
            <div className="text-emerald-800 font-semibold text-xs leading-tight">
              Tangkap reruntuhan sisa sampah yang cocok ke kotakmu!
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="text-sky-800 bg-white hover:bg-slate-100 rounded-xl px-3.5 py-2 font-black border-2 border-sky-200 flex items-center gap-1 text-xs shadow-sm"
          >
            <RotateCcw size={12} /> Ulangi
          </button>
          <button
            onClick={onClose}
            className="text-rose-800 bg-white hover:bg-slate-100 rounded-xl px-3.5 py-2 font-black border-2 border-rose-200 text-xs shadow-sm"
          >
            Kembali
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3.5 mb-4 text-center">
        <Stat
          label={
            <span className="flex items-center justify-center gap-1">
              <Clock size={12} /> Waktu
            </span>
          }
          value={`${time}s`}
          color="text-amber-600"
        />
        <Stat
          label={
            <span className="flex items-center justify-center gap-1">
              <Star size={12} /> Skor
            </span>
          }
          value={`${score}`}
          color="text-sky-600"
        />
        <Stat
          label={
            <span className="flex items-center justify-center gap-1">
              <Heart size={12} /> Nyawa
            </span>
          }
          value={
            lives > 0 ? (
              <div className="flex justify-center gap-0.5 text-rose-500">
                {Array.from({ length: lives }).map((_, i) => (
                  <Heart key={i} size={14} fill="currentColor" />
                ))}
              </div>
            ) : (
              "Habis"
            )
          }
          color="text-rose-600"
        />
      </div>

      {/* Mode Switches */}
      <div className="flex justify-center gap-3 mb-4 bg-emerald-950/5 p-1.5 rounded-2xl border border-emerald-950/10">
        <button
          onClick={() => setBin("organik")}
          className={`flex-1 font-extrabold py-2 px-3 rounded-xl transition-all scale-button flex items-center justify-center gap-1.5 text-xs ${bin === "organik" ? "bg-emerald-600 text-white shadow-md transform -translate-y-0.5" : "bg-transparent text-emerald-800 hover:bg-emerald-100/50"}`}
        >
          <Leaf size={14} /> Mode Organik
        </button>
        <button
          onClick={() => setBin("anorganik")}
          className={`flex-1 font-extrabold py-2 px-3 rounded-xl transition-all scale-button flex items-center justify-center gap-1.5 text-xs ${bin === "anorganik" ? "bg-sky-600 text-white shadow-md transform -translate-y-0.5" : "bg-transparent text-sky-800 hover:bg-sky-100/50"}`}
        >
          <Sparkles size={14} /> Mode Anorganik
        </button>
      </div>

      {/* Cozy 3D Arena Container */}
      <div
        ref={arenaRef}
        onPointerMove={move}
        className="relative mx-auto bg-gradient-to-b from-[#b3e5fc] via-[#e1f5fe] to-[#def7ec] rounded-[32px] border-4 border-sky-400 overflow-hidden shadow-inner touch-none cursor-crosshair h-100"
        style={{ width: W, height: H }}
      >
        {/* Sky perspective grid backdrop lines */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_15%,transparent_15%)] bg-[size:24px_24px] opacity-25" />

        {/* Falling items */}
        {drops.map((d) => (
          <div
            key={d.id}
            className="absolute select-none pointer-events-none transform -translate-x-1/2 -translate-y-1/2 transition-all"
            style={{
              left: d.x + 24,
              top: d.y + 24,
              transition: "top 40ms linear",
            }}
          >
            {renderItem3D(d.itemId)}
          </div>
        ))}

        {/* Beautiful Cozy 3D Bin Catcher */}
        <div
          className={`absolute bottom-3 rounded-2xl border-2 border-white flex flex-col justify-between items-center text-white font-extrabold py-1.5 px-2.5 select-none transition-all duration-150 shadow-[0_8px_0_rgba(15,23,42,0.25)] ${
            bin === "organik"
              ? "bg-gradient-to-b from-emerald-400 to-emerald-600"
              : "bg-gradient-to-b from-sky-400 to-sky-600"
          }`}
          style={{
            left: binX,
            width: BIN_W,
            height: 50,
            transition: "left 75ms ease-out",
          }}
        >
          {/* Wooden basket lid design look-alike top edge */}
          <div className="w-full h-1.5 bg-yellow-900/30 rounded-full" />
          <span className="text-xs uppercase tracking-wide drop-shadow flex-1 flex items-center">
            {bin === "organik" ? "Organik" : "Anorganik"}
          </span>
        </div>

        {/* Game completion splash */}
        {done && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm grid place-items-center z-20">
            <div className="text-center p-6 max-w-[280px]">
              <div className="flex justify-center mb-3 animate-bounce text-amber-400">
                <Trophy size={60} fill="currentColor" />
              </div>
              <div className="text-white text-2xl font-black mb-1">
                Misi Selesai!
              </div>
              <div className="text-emerald-300 font-extrabold text-lg mb-4">
                Skor: {score} · +{score * 8} XP
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={reset}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-2xl py-3 flex items-center justify-center gap-1 px-4 text-xs shadow-md"
                >
                  <RotateCcw size={14} /> Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="w-full bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl py-3 text-xs"
                >
                  Selesai
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  color,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl p-2.5 border-2 border-sky-100 shadow-sm flex flex-col items-center">
      <div className="text-emerald-800/80 font-black text-[10px] uppercase tracking-wider w-full">
        {label}
      </div>
      <div className={`font-black text-lg ${color} leading-none mt-1`}>
        {value}
      </div>
    </div>
  );
}
