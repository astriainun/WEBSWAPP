import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { RotateCcw } from "lucide-react";

const TRASH = ["🥤", "🍌", "🛍️", "🥫", "📦", "🍂"];
const DECOYS = ["🌳", "🌷", "🍀", "🌿", "🐞", "🦋", "🌻", "🍄"];

function renderDetektifIcon(emoji: string) {
  switch (emoji) {
    case "🥤": // Botol Plastik
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect
            x="38"
            y="25"
            width="24"
            height="42"
            rx="4"
            fill="#60a5fa"
            stroke="#1d4ed8"
            strokeWidth="3"
            opacity="0.8"
          />
          <rect x="44" y="18" width="12" height="7" fill="#1d4ed8" rx="1.5" />
          <path
            d="M38 42 L62 48 M38 52 L62 58"
            stroke="#93c5fd"
            strokeWidth="2.5"
          />
        </svg>
      );
    case "🍌": // Kulit Pisang
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 20 Q30 35 25 65 Q45 55 50 60 C55 45 68 52 75 50 Z"
            fill="#fbbf24"
            stroke="#b45309"
            strokeWidth="2"
          />
          <path
            d="M30 65 L40 70 M60 62 L68 64"
            stroke="#78350f"
            strokeWidth="2"
          />
        </svg>
      );
    case "🛍️": // Plastik bekas kotor
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect
            x="25"
            y="32"
            width="50"
            height="45"
            rx="5"
            fill="#f4f4f5"
            stroke="#71717a"
            strokeWidth="2"
            opacity="0.7"
          />
          <path
            d="M35 32 C35 15 65 15 65 32"
            stroke="#71717a"
            strokeWidth="4"
            fill="none"
          />
          <path
            d="M40 45 L60 55 M45 52 L55 58"
            stroke="#ef4444"
            strokeWidth="2.5"
            opacity="0.6"
          />
        </svg>
      );
    case "🥫": // Kaleng Bekas
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect
            x="35"
            y="25"
            width="30"
            height="50"
            rx="3"
            fill="#cbd5e1"
            stroke="#475569"
            strokeWidth="3"
          />
          <line
            x1="35"
            y1="35"
            x2="65"
            y2="35"
            stroke="#475569"
            strokeWidth="2"
          />
          <line
            x1="35"
            y1="50"
            x2="65"
            y2="50"
            stroke="#475569"
            strokeWidth="2"
          />
          <path
            d="M35 60 C42 62 48 62 65 60"
            stroke="#b91c1c"
            strokeWidth="3.5"
          />
        </svg>
      );
    case "📦": // Kardus Penyok
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <polygon
            points="25,35 50,20 75,35 75,70 50,85 25,70"
            fill="#d97706"
            stroke="#78350f"
            strokeWidth="2.5"
          />
          <polyline
            points="25,35 50,50 75,35"
            stroke="#78350f"
            strokeWidth="2"
            fill="none"
          />
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="85"
            stroke="#78350f"
            strokeWidth="2"
          />
          <path
            d="M35 50 Q30 52 35 55"
            stroke="#ef4444"
            strokeWidth="3"
            fill="none"
          />{" "}
          {/* dent */}
        </svg>
      );
    case "🍂": // Daun kering coklat
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M50 15 C40 30 20 40 25 60 C30 75 45 75 50 85 C55 75 70 75 75 60 C80 40 60 30 50 15 Z"
            fill="#b45309"
            stroke="#78350f"
            strokeWidth="2"
          />
        </svg>
      );
    case "🌳": // Buah Pohong Segar rimbun
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect x="46" y="60" width="8" height="25" fill="#78350f" />
          <circle
            cx="50"
            cy="40"
            r="22"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="2"
          />
          <circle cx="38" cy="45" r="14" fill="#16a34a" />
          <circle cx="62" cy="45" r="14" fill="#15803d" />
        </svg>
      );
    case "🌷": // Tulip Cantik
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <line
            x1="50"
            y1="45"
            x2="50"
            y2="85"
            stroke="#15803d"
            strokeWidth="3"
          />
          <path
            d="M50 45 C50 45 35 30 35 50 C35 60 42 65 50 65"
            fill="#eb4899"
            stroke="#be185d"
            strokeWidth="1.5"
          />
          <path
            d="M50 45 C50 45 65 30 65 50 C65 60 58 65 50 65"
            fill="#ec4899"
            stroke="#be185d"
            strokeWidth="1.5"
          />
          <ellipse cx="50" cy="48" rx="8" ry="14" fill="#f43f5e" />
        </svg>
      );
    case "🍀": // Clover Hijau
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <ellipse
            cx="52"
            cy="74"
            rx="5"
            ry="15"
            fill="#15803d"
            transform="rotate(25 52 74)"
          />
          <circle cx="38" cy="45" r="14" fill="#10b981" />
          <circle cx="62" cy="45" r="14" fill="#10b981" />
          <circle cx="50" cy="33" r="14" fill="#059669" />
          <circle cx="50" cy="57" r="14" fill="#059669" />
        </svg>
      );
    case "🌿": // Ranting Rimbun
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <path
            d="M25 75 Q50 50 75 25"
            stroke="#15803d"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M40 60 C32 58 28 48 35 45 C42 45 42 55 40 60 Z"
            fill="#10b981"
          />
          <path
            d="M60 40 C68 45 72 55 65 58 C58 58 58 48 60 40 Z"
            fill="#10b981"
          />
        </svg>
      );
    case "🐞": // Kumbang Cantik
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="24"
            fill="#ef4444"
            stroke="#991b1b"
            strokeWidth="2"
          />
          <circle cx="50" cy="22" r="8" fill="#18181b" />
          <line
            x1="50"
            y1="26"
            x2="50"
            y2="74"
            stroke="#18181b"
            strokeWidth="3.5"
          />
          {/* Spots */}
          <circle cx="38" cy="42" r="3" fill="#18181b" />
          <circle cx="62" cy="42" r="3" fill="#18181b" />
          <circle cx="38" cy="58" r="3" fill="#18181b" />
          <circle cx="62" cy="58" r="3" fill="#18181b" />
        </svg>
      );
    case "🦋": // Kupu-kupu Biru
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <ellipse
            cx="40"
            cy="42"
            rx="16"
            ry="24"
            fill="#38bdf8"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="60"
            cy="42"
            rx="16"
            ry="24"
            fill="#38bdf8"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="42"
            cy="62"
            rx="12"
            ry="18"
            fill="#0ea5e9"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <ellipse
            cx="58"
            cy="62"
            rx="12"
            ry="18"
            fill="#0ea5e9"
            stroke="#0284c7"
            strokeWidth="1.5"
          />
          <rect x="48" y="28" width="4" height="44" rx="2" fill="#1e293b" />
        </svg>
      );
    case "🌻": // Bunga Matahari
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="85"
            stroke="#15803d"
            strokeWidth="3"
          />
          <circle cx="50" cy="50" r="28" fill="#facc15" />
          <circle cx="50" cy="50" r="14" fill="#713f12" />
        </svg>
      );
    case "🍄": // Jamur Hutan
      return (
        <svg
          className="w-10 h-10 drop-shadow"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect
            x="44"
            y="55"
            width="12"
            height="24"
            rx="3"
            fill="#f4f4f5"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <path
            d="M22 55 Q50 20 78 55 Z"
            fill="#ef4444"
            stroke="#b91c1c"
            strokeWidth="2"
          />
          <circle cx="38" cy="38" r="3.5" fill="white" />
          <circle cx="50" cy="44" r="3" fill="white" />
          <circle cx="62" cy="38" r="3.5" fill="white" />
        </svg>
      );
    default:
      return null;
  }
}

type Spot = {
  id: number;
  x: number;
  y: number;
  emoji: string;
  isTrash: boolean;
  found: boolean;
};

function makeRound(round: number): Spot[] {
  const trashCount = 3 + round;
  const decoyCount = 8 + round * 2;
  const spots: Spot[] = [];
  let id = 0;
  const place = (emoji: string, isTrash: boolean) => {
    spots.push({
      id: id++,
      x: 5 + Math.random() * 88,
      y: 5 + Math.random() * 85,
      emoji,
      isTrash,
      found: false,
    });
  };
  for (let i = 0; i < trashCount; i++)
    place(TRASH[Math.floor(Math.random() * TRASH.length)], true);
  for (let i = 0; i < decoyCount; i++)
    place(DECOYS[Math.floor(Math.random() * DECOYS.length)], false);
  return spots;
}

export function DetektifTaman({ onClose }: { onClose: () => void }) {
  const { addXP, addBadge } = useStore();
  const [round, setRound] = useState(1);
  const [spots, setSpots] = useState<Spot[]>(() => makeRound(1));
  const [time, setTime] = useState(40);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [wrong, setWrong] = useState<number | null>(null);

  const remaining = spots.filter((s) => s.isTrash && !s.found).length;

  useEffect(() => {
    if (done) return;
    if (time <= 0) {
      finish();
      return;
    }
    const t = setTimeout(() => setTime((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [time, done]);

  useEffect(() => {
    if (remaining === 0 && !done) {
      // next round
      if (round < 3) {
        setScore((s) => s + 5);
        setRound((r) => r + 1);
        setSpots(makeRound(round + 1));
        setTime((t) => t + 15);
      } else {
        finish();
      }
    }
  }, [remaining, done, round]);

  function finish() {
    setDone(true);
    const reward = score * 8;
    addXP(reward, "Detektif Taman");
    if (score >= 10) addBadge("🔎");
  }

  function tap(s: Spot) {
    if (done || s.found) return;
    if (s.isTrash) {
      setSpots((arr) =>
        arr.map((x) => (x.id === s.id ? { ...x, found: true } : x)),
      );
      setScore((sc) => sc + 1);
    } else {
      setWrong(s.id);
      setTime((t) => Math.max(0, t - 3));
      setTimeout(() => setWrong(null), 400);
    }
  }

  function reset() {
    setRound(1);
    setSpots(makeRound(1));
    setTime(40);
    setScore(0);
    setDone(false);
  }

  return (
    <div className="rounded-3xl bg-gradient-to-b from-amber-50 to-white p-6 border border-amber-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl">🔎</span>
          <div>
            <div
              className="text-emerald-900"
              style={{ fontSize: 18, fontWeight: 700 }}
            >
              Detektif Taman
            </div>
            <div className="text-emerald-700/70" style={{ fontSize: 12 }}>
              Temukan semua sampah tersembunyi di taman!
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="text-emerald-700 bg-emerald-100 rounded-full px-3 py-1.5 flex items-center gap-1"
            style={{ fontSize: 12 }}
          >
            <RotateCcw size={12} /> Ulangi
          </button>
          <button
            onClick={onClose}
            className="text-emerald-700 bg-emerald-100 rounded-full px-3 py-1.5"
            style={{ fontSize: 12 }}
          >
            Tutup
          </button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-3">
        <Stat label="Ronde" value={`${round}/3`} />
        <Stat label="Waktu" value={`${time}s`} />
        <Stat label="Sampah" value={`${remaining}`} />
        <Stat label="Skor" value={`${score}`} />
      </div>

      <div className="relative w-full aspect-[4/3] rounded-2xl bg-gradient-to-b from-emerald-200 via-lime-200 to-emerald-100 border border-emerald-200 overflow-hidden">
        {spots.map((s) =>
          s.found ? null : (
            <motion.button
              key={s.id}
              whileTap={{ scale: 0.7 }}
              onClick={() => tap(s)}
              className={`absolute p-1 select-none hover:scale-110 active:scale-95 transition-all ${wrong === s.id ? "ring-4 ring-rose-400 rounded-full bg-rose-100 animate-bounce" : ""}`}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              {renderDetektifIcon(s.emoji)}
            </motion.button>
          ),
        )}
        <AnimatePresence>
          {done && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-white/90 grid place-items-center"
            >
              <div className="text-center">
                <div className="text-5xl mb-2">🕵️</div>
                <div
                  className="text-emerald-900"
                  style={{ fontSize: 18, fontWeight: 700 }}
                >
                  Misi Detektif Selesai
                </div>
                <div className="text-emerald-700">
                  Skor {score} · +{score * 8} XP
                </div>
                <div className="flex justify-center gap-2 mt-3">
                  <button
                    onClick={reset}
                    className="bg-emerald-500 text-white rounded-xl px-4 py-2 flex items-center gap-1"
                    style={{ fontSize: 12 }}
                  >
                    <RotateCcw size={12} /> Ulangi
                  </button>
                  <button
                    onClick={onClose}
                    className="bg-amber-500 text-white rounded-xl px-4 py-2"
                    style={{ fontSize: 12 }}
                  >
                    Selesai
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white rounded-2xl p-2 text-center border border-amber-100">
      <div className="text-emerald-700/70" style={{ fontSize: 10 }}>
        {label}
      </div>
      <div
        className="text-emerald-900"
        style={{ fontSize: 14, fontWeight: 700 }}
      >
        {value}
      </div>
    </div>
  );
}
