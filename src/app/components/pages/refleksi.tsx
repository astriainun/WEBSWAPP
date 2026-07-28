import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import {
  subscribeToRefleksi,
  submitRefleksiMessage,
  RefleksiMessage,
} from "../../../utils/api";
import {
  Send,
  Heart,
  Sparkles,
  Loader2,
  ChevronRight,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import { AvatarImage } from "../avatar-utils";
import { MisiKuis } from "./misi-kuis";
import { EcoPoster } from "./eco-poster";
import { EcoEssay } from "./eco-essay";
import { useNavTheme } from "../../nav-theme-context";

function RenderPin({ type, className }: { type: string; className?: string }) {
  const { theme } = useNavTheme();

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className={`drop-shadow-md ${className}`}
      style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.4))" }}
    >
      {type === "leaf" && (
        <g
          className="animate-bounce"
          style={{ transformOrigin: "50% 90%", animationDuration: "3s" }}
        >
          <path
            d="M50 90 L50 70"
            stroke={theme.accentColor}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M50 70 C 20 60, 10 30, 50 10 C 90 30, 80 60, 50 70 Z"
            fill="url(#leaf-grad)"
            stroke={theme.headingColor}
            strokeWidth="3"
          />
          <path
            d="M50 70 L50 20"
            stroke={theme.headingColor}
            strokeWidth="4"
            strokeLinecap="round"
            className="opacity-40"
          />
          <path
            d="M50 50 L35 40 M50 40 L65 30 M50 60 L35 50"
            stroke={theme.headingColor}
            strokeWidth="3"
            strokeLinecap="round"
            className="opacity-30"
          />
          <defs>
            <linearGradient id="leaf-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={theme.accentColor} />
              <stop offset="100%" stopColor={theme.headingColor} />
            </linearGradient>
          </defs>
        </g>
      )}
      {type === "flower" && (
        <g
          className="animate-[spin_6s_linear_infinite]"
          style={{ transformOrigin: "center" }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              d="M50 32 C 60 10, 40 10, 50 32"
              transform={`rotate(${deg} 50 50)`}
              fill="url(#flower-grad)"
              stroke="#ca8a04"
              strokeWidth="2"
            />
          ))}
          <circle
            cx="50"
            cy="50"
            r="15"
            fill="#fde047"
            stroke="#ca8a04"
            strokeWidth="3"
            className="z-10 relative"
          />
          <circle cx="45" cy="45" r="4" fill="#ca8a04" opacity="0.6" />
          <defs>
            <linearGradient id="flower-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="100%" stopColor="#eab308" />
            </linearGradient>
          </defs>
        </g>
      )}
      {type === "sakura" && (
        <g
          className="animate-pulse"
          style={{ transformOrigin: "center", animationDuration: "4s" }}
        >
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M50 50 C 70 20, 30 20, 50 50"
              transform={`rotate(${deg} 50 50)`}
              fill="url(#sakura-grad)"
              stroke="#f472b6"
              strokeWidth="2"
            />
          ))}
          <circle cx="50" cy="50" r="8" fill="#f472b6" />
          <defs>
            <linearGradient id="sakura-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fce7f3" />
              <stop offset="100%" stopColor="#f9a8d4" />
            </linearGradient>
          </defs>
        </g>
      )}
      {type === "clover" && (
        <g
          className="animate-pulse"
          style={{ transformOrigin: "center", animationDuration: "3s" }}
        >
          <path
            d="M50 60 L50 90"
            stroke="#166534"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {[45, 135, 225, 315].map((deg) => (
            <circle
              key={deg}
              cx="50"
              cy="35"
              r="18"
              transform={`rotate(${deg} 50 50)`}
              fill="url(#clover-grad)"
              stroke="#22c55e"
              strokeWidth="2"
            />
          ))}
          <defs>
            <linearGradient id="clover-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86efac" />
              <stop offset="100%" stopColor="#4ade80" />
            </linearGradient>
          </defs>
        </g>
      )}
    </svg>
  );
}

function RenderMoodSVG({ mood }: { mood: string }) {
  const getGradient = (m: string) => {
    switch (m) {
      case "senang":
        return ["#fde047", "#eab308"];
      case "bahagia":
        return ["#fef08a", "#f59e0b"];
      case "sedih":
        return ["#bae6fd", "#38bdf8"];
      case "bingung":
        return ["#e9d5ff", "#a855f7"];
      case "marah":
        return ["#fca5a5", "#ef4444"];
      case "kecewa":
        return ["#fed7aa", "#f97316"];
      case "putus_asa":
        return ["#cbd5e1", "#64748b"];
      default:
        return ["#fde047", "#eab308"];
    }
  };

  const colors = getGradient(mood);

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      className="w-full h-full drop-shadow-md"
    >
      <defs>
        <linearGradient id={`grad-${mood}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={colors[0]} />
          <stop offset="100%" stopColor={colors[1]} />
        </linearGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="45"
        fill={`url(#grad-${mood})`}
        stroke="rgba(0,0,0,0.1)"
        strokeWidth="3"
      />

      {mood === "senang" && (
        <>
          <circle cx="35" cy="40" r="5" fill="#57534e" />
          <circle cx="65" cy="40" r="5" fill="#57534e" />
          <path
            d="M35 60 Q 50 75 65 60"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
      {mood === "bahagia" && (
        <>
          <path
            d="M 30 40 Q 35 30 40 40"
            stroke="#57534e"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 60 40 Q 65 30 70 40"
            stroke="#57534e"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 35 55 Q 50 80 65 55 Z"
            fill="#ef4444"
            stroke="#57534e"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </>
      )}
      {mood === "sedih" && (
        <>
          <circle cx="35" cy="45" r="5" fill="#57534e" />
          <circle cx="65" cy="45" r="5" fill="#57534e" />
          <path
            d="M35 65 Q 50 55 65 65"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 35 48 L 35 55"
            stroke="#bae6fd"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </>
      )}
      {mood === "bingung" && (
        <>
          <path
            d="M 25 35 Q 35 25 45 40"
            stroke="#57534e"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="35" cy="45" r="5" fill="#57534e" />
          <circle cx="65" cy="45" r="4" fill="#57534e" />
          <path
            d="M40 65 Q 50 60 60 65 Q 50 70 40 65"
            stroke="#57534e"
            strokeWidth="3"
            fill="none"
          />
        </>
      )}
      {mood === "marah" && (
        <>
          <path
            d="M 25 35 L 45 45"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 75 35 L 55 45"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <circle cx="35" cy="50" r="4" fill="#57534e" />
          <circle cx="65" cy="50" r="4" fill="#57534e" />
          <path
            d="M 35 70 Q 50 60 65 70"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
      {mood === "kecewa" && (
        <>
          <circle cx="35" cy="40" r="5" fill="#57534e" />
          <circle cx="65" cy="40" r="5" fill="#57534e" />
          <path
            d="M35 65 L 65 65"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}
      {mood === "putus_asa" && (
        <>
          <path
            d="M 30 40 L 40 40 M 60 40 L 70 40"
            stroke="#57534e"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M35 65 Q 50 50 65 65"
            stroke="#57534e"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 35 30 L 40 45"
            stroke="#334155"
            strokeWidth="2"
            opacity="0.5"
          />
          <path
            d="M 65 30 L 60 45"
            stroke="#334155"
            strokeWidth="2"
            opacity="0.5"
          />
        </>
      )}
    </svg>
  );
}

const PIN_STYLES = ["leaf", "flower", "sakura", "clover"];
const MOODS = [
  { id: "senang", label: "Senang" },
  { id: "bahagia", label: "Bahagia" },
  { id: "sedih", label: "Sedih" },
  { id: "bingung", label: "Bingung" },
  { id: "marah", label: "Marah" },
  { id: "kecewa", label: "Kecewa" },
  { id: "putus_asa", label: "Putus Asa" },
];

const NOTE_COLORS = [
  { id: "yellow", class: "bg-yellow-50 border-yellow-200 text-yellow-900" },
  { id: "green", class: "bg-lime-50 border-lime-200 text-lime-900" },
  { id: "pink", class: "bg-pink-50 border-pink-200 text-pink-900" },
  { id: "blue", class: "bg-sky-50 border-sky-200 text-sky-900" },
];

function WordLimitedTextarea({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  const wordCount = value
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0).length;

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newText = e.target.value;
    const count = newText
      .trim()
      .split(/\s+/)
      .filter((w) => w.length > 0).length;
    if (count <= 50) {
      onChange(newText);
    } else {
      if (newText.length < value.length) {
        onChange(newText);
      }
    }
  };

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-white border-2 border-slate-200 rounded-xl px-4 py-3 min-h-[90px] resize-y font-medium text-slate-700 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 outline-none transition-all placeholder:text-slate-400"
      />
      <div
        className={`absolute bottom-3 right-3 text-xs font-bold px-2 py-1 rounded-md ${wordCount >= 50 ? "bg-rose-100 text-rose-600" : "bg-slate-100 text-slate-500"}`}
      >
        {wordCount}/50
      </div>
    </div>
  );
}

export function Refleksi() {
  const { student, pushToast } = useStore();
  const { theme } = useNavTheme();
  const [activeView, setActiveView] = useState<
    "none" | "notes" | "kuis" | "poster" | "essay"
  >("none");

  const [messages, setMessages] = useState<RefleksiMessage[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState(
    student?.nickname || student?.fullName || "",
  );
  const [q1, setQ1] = useState("");
  const [q2, setQ2] = useState("");
  const [q3, setQ3] = useState("");
  const [q4, setQ4] = useState("");
  const [selectedMood, setSelectedMood] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const unsub = subscribeToRefleksi((msgs) => {
      setMessages(msgs);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const isValid =
    name.trim() &&
    q1.trim() &&
    q2.trim() &&
    q3.trim() &&
    q4.trim() &&
    selectedMood;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid)
      return pushToast(
        "Harap lengkapi semua pertanyaan dan pilih ekspresi!",
        "error",
      );

    setIsSubmitting(true);
    const pin = PIN_STYLES[Math.floor(Math.random() * PIN_STYLES.length)];
    const color = NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];

    await submitRefleksiMessage({
      name: name.trim(),
      avatar: student?.avatar || "avatar-1",
      avatarBg: "from-lime-300 to-emerald-400",
      text: "",
      q1: q1.trim(),
      q2: q2.trim(),
      q3: q3.trim(),
      q4: q4.trim(),
      mood: selectedMood,
      date: new Date().toISOString(),
      pinType: pin,
      colorType: color.id,
    });

    setQ1("");
    setQ2("");
    setQ3("");
    setQ4("");
    setSelectedMood("");
    pushToast("Yeay! Refleksimu berhasil dikirim ke Papan!", "success");
    setIsSubmitting(false);
    setActiveView("none");
  };

  if (activeView === "none") {
    return (
      <div className="w-full mt-4">
        <div className="flex items-center justify-between mb-2">
          <div
            className="text-emerald-900"
            style={{ fontSize: 15, fontWeight: 700 }}
          >
            💭 REFLEKSI DAN EVALUASI
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {/* Eco Notes Button */}
          <motion.button
            onClick={() => setActiveView("notes")}
            whileTap={{ scale: 0.96 }}
            className="w-full snap-start rounded-3xl bg-gradient-to-br from-lime-200 via-emerald-100 to-emerald-50 p-4 text-left shadow-[0_4px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/40" />
            <div className="h-12 mb-2 flex items-center scale-90 origin-left">
              <RenderPin type="leaf" className="w-12 h-12 drop-shadow-lg" />
            </div>
            <div
              className="mt-1 text-emerald-900"
              style={{ fontSize: 14, fontWeight: 800 }}
            >
              Eco Notes
            </div>
            <div className="flex items-center justify-between mt-2">
              <span
                className="bg-white/80 text-emerald-700 rounded-full px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 700 }}
              >
                Evaluasi
              </span>
              <div className="bg-emerald-500 text-white w-7 h-7 rounded-lg grid place-items-center shadow-[0_2px_0_rgba(0,0,0,0.15)]">
                <ChevronRight size={12} />
              </div>
            </div>
          </motion.button>

          {/* Eco Quiz Button */}
          <motion.button
            onClick={() => setActiveView("kuis")}
            whileTap={{ scale: 0.96 }}
            className="w-full snap-start rounded-3xl bg-gradient-to-br from-orange-200 via-orange-100 to-amber-50 p-4 text-left shadow-[0_4px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/40" />
            <div className="h-12 mb-2 flex items-center scale-90 origin-left">
              <svg
                className="w-12 h-12 drop-shadow-lg animate-[wiggle_4s_ease-in-out_infinite]"
                viewBox="0 0 100 100"
                fill="none"
              >
                <rect
                  x="22"
                  y="22"
                  width="56"
                  height="56"
                  rx="15"
                  fill="#f59e0b"
                  stroke="#92400e"
                  strokeWidth="5"
                />
                <rect
                  x="28"
                  y="28"
                  width="44"
                  height="44"
                  rx="11"
                  fill="#fbbf24"
                />
                <text
                  x="40"
                  y="61"
                  fill="#78350f"
                  fontSize="38"
                  fontWeight="1000"
                  fontFamily="sans-serif"
                >
                  ?
                </text>
              </svg>
            </div>
            <div
              className="mt-1 text-orange-900"
              style={{ fontSize: 14, fontWeight: 800 }}
            >
              Eco Quiz
            </div>
            <div className="flex items-center justify-between mt-2">
              <span
                className="bg-white/80 text-orange-700 rounded-full px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 700 }}
              >
                Level 1-10
              </span>
              <div className="bg-orange-500 text-white w-7 h-7 rounded-lg grid place-items-center shadow-[0_2px_0_rgba(0,0,0,0.15)]">
                <ChevronRight size={12} />
              </div>
            </div>
          </motion.button>

          {/* Eco Poster Button */}
          <motion.button
            onClick={() => setActiveView("poster")}
            whileTap={{ scale: 0.96 }}
            className="w-full snap-start rounded-3xl bg-gradient-to-br from-blue-200 via-cyan-100 to-sky-50 p-4 text-left shadow-[0_4px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/40" />
            <div className="h-12 mb-2 flex items-center scale-90 origin-left">
              <span className="text-5xl drop-shadow-lg">🎨</span>
            </div>
            <div
              className="mt-1 text-blue-900"
              style={{ fontSize: 14, fontWeight: 800 }}
            >
              Eco Poster
            </div>
            <div className="flex items-center justify-between mt-2">
              <span
                className="bg-white/80 text-blue-700 rounded-full px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 700 }}
              >
                Digital Art
              </span>
              <div className="bg-blue-500 text-white w-7 h-7 rounded-lg grid place-items-center shadow-[0_2px_0_rgba(0,0,0,0.15)]">
                <ChevronRight size={12} />
              </div>
            </div>
          </motion.button>

          {/* Eco Esai Button */}
          <motion.button
            onClick={() => setActiveView("essay")}
            whileTap={{ scale: 0.96 }}
            className="w-full snap-start rounded-3xl bg-gradient-to-br from-fuchsia-200 via-purple-100 to-fuchsia-50 p-4 text-left shadow-[0_4px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white"
          >
            <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-white/40" />
            <div className="h-12 mb-2 flex items-center scale-90 origin-left">
              <span className="text-5xl drop-shadow-lg">📝</span>
            </div>
            <div
              className="mt-1 text-fuchsia-900"
              style={{ fontSize: 14, fontWeight: 800 }}
            >
              Eco Esai
            </div>
            <div className="flex items-center justify-between mt-2">
              <span
                className="bg-white/80 text-fuchsia-700 rounded-full px-2 py-0.5"
                style={{ fontSize: 10, fontWeight: 700 }}
              >
                HOTS
              </span>
              <div className="bg-fuchsia-500 text-white w-7 h-7 rounded-lg grid place-items-center shadow-[0_2px_0_rgba(0,0,0,0.15)]">
                <ChevronRight size={12} />
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    );
  }

  if (activeView === "kuis") {
    return (
      <div className="w-full mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button
          onClick={() => setActiveView("none")}
          className="flex items-center gap-1 text-emerald-700 mb-3 hover:text-emerald-900 transition-colors"
          style={{ fontSize: 13, fontWeight: 600 }}
        >
          <ArrowLeft size={16} /> Kembali
        </button>
        <MisiKuis />
      </div>
    );
  }

  if (activeView === "poster") {
    return <EcoPoster onBack={() => setActiveView("none")} />;
  }

  if (activeView === "essay") {
    return <EcoEssay onClose={() => setActiveView("none")} />;
  }

  return (
    <div className="w-full font-sans space-y-6 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div
          style={{
            color: theme.headingColor,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.5px",
          }}
        >
          📝 ECO NOTES
        </div>
        <button
          onClick={() => setActiveView("none")}
          className="text-sm font-bold px-3 py-1 rounded-full hover:opacity-80 transition-opacity"
          style={{ backgroundColor: theme.chipBg, color: theme.chipColor }}
        >
          Tutup Papan
        </button>
      </div>

      <motion.div className="bg-slate-50 border-2 border-slate-200/60 rounded-3xl p-5 md:p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-3 text-emerald-500 shadow-inner">
            <Heart className="w-8 h-8 fill-emerald-400" />
          </div>
          <h2 className="text-2xl font-black text-slate-800">
            Evaluasi Pembelajaran
          </h2>
          <p className="text-slate-500 font-medium mt-2 text-sm">
            Bagikan pengalamanmu, jawab dengan jujur ya!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="font-bold text-slate-700 block">
              Nama Panggilan
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Bima"
              className="w-full bg-white border-2 border-slate-200 rounded-xl px-4 py-3 font-semibold text-slate-700 focus:border-emerald-500 outline-none transition-all"
              maxLength={20}
            />
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="font-bold text-slate-700 block gap-2 flex items-center">
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 text-xs flex items-center justify-center">
                  1
                </span>
                Hal apa yang paling berkesan selama mengikuti pembelajaran?
              </label>
              <WordLimitedTextarea
                value={q1}
                onChange={setQ1}
                placeholder="Tuliskan hal paling berkesan..."
              />
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 block gap-2 flex items-center">
                <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center">
                  2
                </span>
                Kesulitan apa yang dialami selama pembelajaran?
              </label>
              <WordLimitedTextarea
                value={q2}
                onChange={setQ2}
                placeholder="Tuliskan kesulitanmu..."
              />
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 block gap-2 flex items-center">
                <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 text-xs flex items-center justify-center">
                  3
                </span>
                Memori atau ingatan apa yang diingat saat pembelajaran?
              </label>
              <WordLimitedTextarea
                value={q3}
                onChange={setQ3}
                placeholder="Mengingat saat bermain game..."
              />
            </div>

            <div className="space-y-2">
              <label className="font-bold text-slate-700 block gap-2 flex items-center">
                <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 text-xs flex items-center justify-center">
                  4
                </span>
                Apa kesan dan pesan belajar bersama Ibu Ainun?
              </label>
              <WordLimitedTextarea
                value={q4}
                onChange={setQ4}
                placeholder="Pesan untuk Ibu Ainun..."
              />
            </div>
          </div>

          <div className="bg-white border-2 border-slate-100 p-4 rounded-2xl">
            <label className="font-bold text-slate-700 block mb-4 text-center">
              Bagaimana ekspresi perasaanmu hari ini?
            </label>
            <div className="flex flex-wrap justify-center gap-4">
              {MOODS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMood(m.id)}
                  className={`flex flex-col items-center gap-2 p-2 rounded-xl transition-all ${selectedMood === m.id ? "bg-slate-100 scale-110 shadow-sm" : "hover:bg-slate-50 grayscale hover:grayscale-0 opacity-60 hover:opacity-100"}`}
                >
                  <div className="w-12 h-12">
                    <RenderMoodSVG mood={m.id} />
                  </div>
                  <span
                    className={`text-[10px] font-bold ${selectedMood === m.id ? "text-slate-800" : "text-slate-500"}`}
                  >
                    {m.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting || !isValid}
            style={{
              background: theme.accentGradient,
            }}
            className="w-full btn-3d text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none hover:opacity-90 transition-opacity"
          >
            {isSubmitting ? (
              <Loader2 className="animate-spin w-6 h-6" />
            ) : (
              <>
                <Send className="w-5 h-5 fill-white" /> Kirim Refleksi
              </>
            )}
          </button>
        </form>
      </motion.div>

      {/* Grid Sticky Notes (Papan) */}
      <div
        className="rounded-3xl p-6 border-2"
        style={{ backgroundColor: theme.chipBg, borderColor: theme.chipBorder }}
      >
        <h2
          className="text-xl font-black mb-6 flex items-center gap-2 drop-shadow-sm"
          style={{ color: theme.headingColor }}
        >
          <RenderPin type="leaf" className="w-6 h-6" /> Eco Notes
        </h2>

        {loading ? (
          <div className="flex justify-center p-12">
            <Loader2
              className="w-10 h-10 animate-spin"
              style={{ color: theme.accentColor }}
            />
          </div>
        ) : messages.length === 0 ? (
          <div
            className="bg-white/50 border-2 border-dashed rounded-2xl p-10 text-center font-bold"
            style={{ borderColor: theme.chipBorder, color: theme.bodyColor }}
          >
            Belum ada memori yang tertempel.
            <br />
            Jadilah yang pertama!
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-8 pb-4">
            <AnimatePresence>
              {messages.map((msg) => {
                const rotateDeg = (msg.id.charCodeAt(0) % 7) - 3;
                return (
                  <LeafNoteCard key={msg.id} msg={msg} rotateDeg={rotateDeg} />
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}

function LeafNoteCard({
  msg,
  rotateDeg,
}: {
  msg: RefleksiMessage;
  rotateDeg: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const color =
    NOTE_COLORS.find((c) => c.id === msg.colorType) || NOTE_COLORS[0];
  const { theme } = useNavTheme();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      className="relative break-inside-avoid perspective-1000 cursor-pointer"
      style={{ transform: `rotate(${rotateDeg}deg)`, perspective: "1000px" }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <motion.div
        animate={{ rotateY: isOpen ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full"
      >
        {/* FRONT: LEAF (Closed State) */}
        <div
          className="absolute inset-0 w-full h-full flex flex-col items-center justify-center shadow-[0_8px_15px_-3px_rgba(0,0,0,0.4)] rounded-bl-[60px] rounded-tr-[60px] rounded-tl-xl rounded-br-xl border-4 overflow-hidden"
          style={{
            background: theme.accentGradient,
            borderColor: theme.chipBorder,
            color: theme.headingColor,
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            pointerEvents: isOpen ? "none" : "auto",
          }}
        >
          {/* Subtle leaf veins */}
          <div className="absolute inset-0 opacity-[0.25] pointer-events-none">
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M 0 100 C 30 70 70 30 100 0"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M 50 50 C 40 40 20 30 20 20"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 60 40 C 70 30 80 20 80 20"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 40 60 C 30 70 20 80 20 80"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M 70 70 C 80 80 90 90 90 90"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>

          {/* Big adorable animated leaf icon on the cover */}
          <div className="w-16 h-16 drop-shadow-lg mb-2">
            <RenderPin type={msg.pinType || "leaf"} className="w-full h-full" />
          </div>

          <div className="bg-white/20 backdrop-blur-sm px-4 py-1.5 rounded-full font-bold text-sm shadow-inner break-words max-w-[80%] text-center">
            Dari: {msg.name}
          </div>
          <div className="mt-2 text-[10px] uppercase font-bold tracking-widest animate-pulse opacity-80">
            Ketuk untuk membuka
          </div>
        </div>

        {/* BACK: STICKY NOTE (Opened State) */}
        <div
          className={`relative w-full pt-10 pb-16 px-5 rounded-bl-[60px] rounded-tr-[60px] rounded-tl-xl rounded-br-xl ${color.class} shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] border-4 border-white min-h-[280px]`}
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            pointerEvents: isOpen ? "auto" : "none",
          }}
        >
          <div className="space-y-4 mb-4 font-hand font-medium text-black/80 leading-snug">
            {msg.text && (
              <div className="text-sm border-b border-black/10 pb-2">
                {msg.text}
              </div>
            )}
            {msg.q1 && (
              <div>
                <strong className="text-[11px] uppercase tracking-wider block opacity-60">
                  Paling Berkesan:
                </strong>
                <span className="text-sm block">{msg.q1}</span>
              </div>
            )}
            {msg.q2 && (
              <div>
                <strong className="text-[11px] uppercase tracking-wider block opacity-60">
                  Kesulitan:
                </strong>
                <span className="text-sm block">{msg.q2}</span>
              </div>
            )}
            {msg.q3 && (
              <div>
                <strong className="text-[11px] uppercase tracking-wider block opacity-60">
                  Memori:
                </strong>
                <span className="text-sm block">{msg.q3}</span>
              </div>
            )}
            {msg.q4 && (
              <div>
                <strong className="text-[11px] uppercase tracking-wider block opacity-60">
                  Pesan Ibu Ainun:
                </strong>
                <span className="text-sm block">{msg.q4}</span>
              </div>
            )}
          </div>

          <div className="flex items-end justify-between mt-6 pt-4 border-t border-black/10 pb-2 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white shadow-sm p-0.5 shrink-0 overflow-hidden border border-black/10">
                <AvatarImage
                  avatar={msg.avatar}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-[13px] opacity-90">
                  {msg.name}
                </div>
                <div className="text-[10px] opacity-60 font-sans">
                  {new Date(msg.date).toLocaleDateString()}
                </div>
              </div>
            </div>
            {msg.mood && (
              <div
                className="w-8 h-8 drop-shadow-sm"
                title={MOODS.find((m) => m.id === msg.mood)?.label}
              >
                <RenderMoodSVG mood={msg.mood} />
              </div>
            )}
          </div>

          {/* Small animated leaf decoration at bottom right */}
          <div className="absolute bottom-3 right-3 w-10 h-10 pointer-events-none drop-shadow-md opacity-80 z-0">
            <RenderPin type={msg.pinType || "leaf"} className="w-full h-full" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
