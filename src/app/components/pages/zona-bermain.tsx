import { useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { Play, ChevronRight, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { BalapPemilah } from "../games/balap-pemilah";
import { TekaTekiSilang } from "../games/teka-teki-silang";
import { PerjalananEcoHero } from "../games/perjalanan-eco-hero";
import { MisiKuis } from "./misi-kuis";
import { CariKata } from "../games/cari-kata";
import { LkpdIndividu } from "./lkpd-individu";
import { LkpdKelompok } from "./lkpd-kelompok";

import { EcoAdventure } from "../games/eco-adventure";

// Handcrafted Cozy 3D Vector Icons (No simple emojis)
function renderGameIcon(id: string) {
  switch (id) {
    case "eco-adventure":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          <ellipse
            cx="50"
            cy="65"
            rx="40"
            ry="20"
            fill="#34d399"
            stroke="#059669"
            strokeWidth="4"
          />
          <path
            d="M 30 55 C 40 45, 60 45, 70 55"
            stroke="#065f46"
            strokeWidth="3"
            fill="none"
            opacity="0.5"
          />
          {/* Leaves/trees */}
          <circle
            cx="25"
            cy="50"
            r="10"
            fill="#10b981"
            stroke="#047857"
            strokeWidth="3"
          />
          <circle
            cx="75"
            cy="50"
            r="12"
            fill="#10b981"
            stroke="#047857"
            strokeWidth="3"
          />
          <path
            d="M 50 35 L 50 55"
            stroke="#78350f"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <polygon
            points="50,15 35,40 65,40"
            fill="#059669"
            stroke="#047857"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "ecosort":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Fun 3D Bins */}
          <rect
            x="18"
            y="35"
            width="26"
            height="45"
            rx="6"
            fill="#3b82f6"
            stroke="#2563eb"
            strokeWidth="3"
          />
          <path
            d="M14 30 Q31 26 48 30 L46 35 L16 35 Z"
            fill="#60a5fa"
            stroke="#2563eb"
            strokeWidth="2.5"
          />
          <path
            d="M26 45 L26 70"
            stroke="#60a5fa"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="56"
            y="35"
            width="26"
            height="45"
            rx="6"
            fill="#eab308"
            stroke="#ca8a04"
            strokeWidth="3"
          />
          <path
            d="M52 30 Q69 26 86 30 L84 35 L54 35 Z"
            fill="#fde047"
            stroke="#ca8a04"
            strokeWidth="2.5"
          />
          <path
            d="M64 45 L64 70"
            stroke="#fde047"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Leaves/Garbage floating */}
          <path
            d="M42 22 Q48 15 54 20 Q56 25 50 30 Q44 25 42 22 Z"
            fill="#22c55e"
            stroke="#16a34a"
            strokeWidth="1.5"
          />
          <path
            d="M75 18 L85 24"
            stroke="#475569"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Sparkles */}
          <circle cx="85" cy="55" r="2.5" fill="#facc15" />
          <circle cx="12" cy="55" r="2.5" fill="#60a5fa" />
        </svg>
      );
    case "cari-kata":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          <rect
            x="15"
            y="15"
            width="70"
            height="70"
            rx="18"
            fill="#1e293b"
            stroke="#475569"
            strokeWidth="4"
          />
          <rect x="22" y="22" width="56" height="56" rx="12" fill="#fffbeb" />
          {/* Letters inside */}
          <text
            x="30"
            y="44"
            fill="#0f172a"
            fontSize="15"
            fontWeight="950"
            fontFamily="sans-serif"
          >
            B
          </text>
          <text
            x="32"
            y="66"
            fill="#0f172a"
            fontSize="15"
            fontWeight="950"
            fontFamily="sans-serif"
          >
            U
          </text>
          <text
            x="54"
            y="44"
            fill="#1e3a8a"
            fontSize="15"
            fontWeight="950"
            fontFamily="sans-serif"
          >
            M
          </text>
          <text
            x="56"
            y="66"
            fill="#0f172a"
            fontSize="15"
            fontWeight="950"
            fontFamily="sans-serif"
          >
            I
          </text>
          {/* Magnifying Glass 3D floating */}
          <circle
            cx="58"
            cy="46"
            r="14"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="4"
            opacity="0.9"
          />
          <path
            d="M68 56 L88 76"
            stroke="#0284c7"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M68 56 L88 76"
            stroke="#075985"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M50 40 L53 43"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "eco-hero":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Solid 3D stylized globe */}
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="#0ea5e9"
            stroke="#0369a1"
            strokeWidth="3"
          />
          {/* Continents */}
          <path
            d="M30 35 C25 45 42 48 38 65 C45 68 55 58 60 72 C68 70 78 55 74 40 C68 32 50 36 46 25 C40 22 35 28 30 35 Z"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="1.5"
          />
          {/* Tiny 3D isometric trees on the globe */}
          <g transform="translate(42, 34) scale(1.1)">
            <path d="M5 12 L0 20 L10 20 Z" fill="#166534" />
            <rect x="4.2" y="20" width="1.6" height="4" fill="#78350f" />
          </g>
          {/* White atmosphere orbit trail ring */}
          <ellipse
            cx="50"
            cy="50"
            rx="44"
            ry="14"
            stroke="white"
            strokeWidth="3.5"
            opacity="0.85"
            transform="rotate(-15 50 50)"
          />
        </svg>
      );
    case "balap":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Waving checkered flag */}
          <path
            d="M23 76 L23 16 Q35 19 47 16 Q59 13 79 16 L79 51 Q59 48 47 51 Q35 54 23 51"
            fill="#f8fafc"
            stroke="#1e293b"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Black patches */}
          <path
            d="M23 16 L33 17 L33 29 L23 28 Z M43 17 L53 16 L53 28 L43 29 Z M63 15 L73 15 L73 27 L63 27 Z M33 29 L43 29 L43 40 L33 40 Z M53 28 L63 27 L63 39 L53 39 Z"
            fill="#1e293b"
          />
          <path
            d="M23 40 L33 40 L33 52 L23 51 Z M43 40 L53 39 L53 51 L43 51 Z M63 39 L73 39 L73 51 L63 51 Z"
            fill="#1e293b"
          />
          {/* Flagpole gold */}
          <line
            x1="23"
            y1="12"
            x2="23"
            y2="88"
            stroke="#ca8a04"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="23" cy="11" r="5.5" fill="#f59e0b" />
        </svg>
      );
    case "tts":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Interlocking puzzle crossword grid 3D look-alike */}
          <g transform="translate(0, 4)">
            <rect
              x="15"
              y="22"
              width="30"
              height="30"
              rx="7"
              fill="#8b5cf6"
              stroke="#5b21b6"
              strokeWidth="3"
            />
            <rect x="15" y="22" width="30" height="6" fill="#a78bfa" rx="3" />
            <text x="24" y="44" fill="white" fontSize="16" fontWeight="950">
              A
            </text>

            <rect
              x="42"
              y="22"
              width="30"
              height="30"
              rx="7"
              fill="#10b981"
              stroke="#065f46"
              strokeWidth="3"
            />
            <rect x="42" y="22" width="30" height="6" fill="#34d399" rx="3" />
            <text x="51" y="44" fill="white" fontSize="16" fontWeight="950">
              M
            </text>

            <rect
              x="42"
              y="49"
              width="30"
              height="30"
              rx="7"
              fill="#ec4899"
              stroke="#9d174d"
              strokeWidth="3"
            />
            <rect x="42" y="49" width="30" height="6" fill="#f472b6" rx="3" />
            <text x="51" y="70" fill="white" fontSize="16" fontWeight="950">
              B
            </text>

            <rect
              x="69"
              y="49"
              width="30"
              height="30"
              rx="7"
              fill="#38bdf8"
              stroke="#0369a1"
              strokeWidth="3"
            />
            <rect x="69" y="49" width="30" height="6" fill="#7dd3fc" rx="3" />
            <text x="78" y="70" fill="white" fontSize="16" fontWeight="950">
              U
            </text>
          </g>
        </svg>
      );
    case "kuis":
      return (
        <svg
          className="w-20 h-20 drop-shadow-lg transform hover:rotate-3 transition-transform"
          viewBox="0 0 100 100"
          fill="none"
        >
          {/* Gold star question box pedestal */}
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
          <rect x="28" y="28" width="44" height="44" rx="11" fill="#fbbf24" />
          {/* Big Question Mark */}
          <text
            x="39"
            y="62"
            fill="#78350f"
            fontSize="42"
            fontWeight="1000"
            fontFamily="sans-serif"
          >
            ?
          </text>
          {/* Tiny glowing stars */}
          <path
            d="M12 25 L14 18 L20 20 L15 24 L17 31 L12 27 L6 30 L9 24 Z"
            fill="#eab308"
          />
          <path
            d="M84 75 L86 68 L92 70 L87 74 L89 81 L84 77 L78 80 L81 74 Z"
            fill="#eab308"
          />
        </svg>
      );
    default:
      return null;
  }
}

const mainGames = [
  {
    id: "ecosort",
    title: "Eco Sort",
    desc: "Simulasi 3D seru memilah sampah!",
    bg: "from-emerald-200 via-emerald-100 to-white",
    accent: "bg-emerald-600",
    level: "Baru!",
  },
  {
    id: "cari-kata",
    title: "Eco Words",
    desc: "Cari kata-kata pelestarian bumi!",
    bg: "from-sky-200 via-teal-100 to-white",
    accent: "bg-teal-500",
    level: "Level Baru",
  },
];

const activityGames = [
  {
    id: "eco-hero",
    title: "Eco Hero Adventure",
    desc: "Misi 3D simulasi sortir & kuis!",
    bg: "from-blue-200 via-blue-100 to-white",
    accent: "bg-blue-500",
    level: "Lv. 1-4",
  },
  {
    id: "balap",
    title: "Balap Pemilah",
    desc: "Adu cepat memilah sampah!",
    bg: "from-emerald-200 via-emerald-100 to-white",
    accent: "bg-emerald-500",
    level: "Lv. 1-5",
  },
  {
    id: "tts",
    title: "Teka-Teki Silang",
    desc: "Isi kotak kata bertema lingkungan!",
    bg: "from-violet-200 via-violet-100 to-white",
    accent: "bg-violet-500",
    level: "Semua Level",
  },
];

export function ZonaBermain({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const [active, setActive] = useState<string | null>(null);
  const [category, setCategory] = useState<
    "all" | "main" | "activities" | "lkpd"
  >("all");

  const renderActiveGame = () => {
    if (active === "eco-adventure")
      return <EcoAdventure onClose={() => setActive(null)} />;
    if (active === "eco-hero")
      return <PerjalananEcoHero onClose={() => setActive(null)} />;
    if (active === "balap")
      return <BalapPemilah onClose={() => setActive(null)} />;
    if (active === "tts")
      return <TekaTekiSilang onClose={() => setActive(null)} />;
    if (active === "cari-kata")
      return <CariKata onClose={() => setActive(null)} />;
    if (active === "lkpd-individu")
      return <LkpdIndividu onClose={() => setActive(null)} />;
    if (active === "lkpd-kelompok")
      return <LkpdKelompok onClose={() => setActive(null)} />;
    return null;
  };

  const activeGameContent = renderActiveGame();
  if (activeGameContent) {
    return createPortal(
      <div className="fixed inset-0 z-[999999] bg-white overflow-y-auto flex flex-col items-center justify-center p-0 md:p-4 m-0 h-screen w-screen">
        <div className="w-full h-full md:max-w-5xl relative bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
          {activeGameContent}
        </div>
      </div>,
      document.body
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-slate-150/85">
        <div>
          <div
            className="text-emerald-950 flex items-center gap-2"
            style={{ fontSize: 24, fontWeight: 800 }}
          >
            🎮 Zona Bermain & Belajar
          </div>
          <div
            className="text-emerald-700/80 font-semibold"
            style={{ fontSize: 13 }}
          >
            Mainkan game 3D interaktif yang seru untuk kumpulkan poin Sowie!
          </div>
        </div>

        {/* Dynamic switcher tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl border border-slate-200 self-start sm:self-auto shadow-sm overflow-x-auto max-w-full scrollbar-none">
          <button
            onClick={() => setCategory("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${category === "all" ? "bg-white text-emerald-950 shadow-sm font-extrabold" : "text-slate-600 hover:text-slate-900"}`}
          >
            Semua Game
          </button>
          <button
            onClick={() => setCategory("main")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${category === "main" ? "bg-emerald-600 text-white shadow-sm font-extrabold" : "text-slate-600 hover:text-slate-900"}`}
          >
            ⭐ Main Games (3D)
          </button>
          <button
            onClick={() => setCategory("activities")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${category === "activities" ? "bg-white text-emerald-950 shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"}`}
          >
            🎒 BONUS GAMES
          </button>
          <button
            onClick={() => setCategory("lkpd")}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${category === "lkpd" ? "bg-sky-500 text-white shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"}`}
          >
            📋 LEMBAR KERJA PESERTA DIDIK
          </button>
        </div>
      </div>

      {/* 1. MAIN GAMES CATEGORY */}
      {(category === "all" || category === "main") && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 font-black text-emerald-950 text-lg">
            ⭐ Main Games (Game Utama Interaktif 3D)
          </div>
          <div
            className={
              compact
                ? "grid grid-cols-1 gap-4"
                : "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
            }
          >
            {mainGames.map((g) => (
              <motion.button
                key={g.id}
                onClick={() => {
                  if (g.id === "ecosort") {
                    navigate("/ecosort");
                  } else {
                    setActive(g.id);
                  }
                }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`btn-3d text-left rounded-3xl p-5 bg-gradient-to-b ${g.bg} border border-white shadow-[0_8px_0_rgba(16,124,16,0.12)] cursor-pointer relative overflow-hidden`}
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/40" />
                <div className="mb-3 relative h-20 flex items-center">
                  {renderGameIcon(g.id)}
                </div>
                <div
                  className="text-emerald-950 relative"
                  style={{ fontSize: 18, fontWeight: 855 }}
                >
                  {g.title}
                </div>
                <div
                  className="text-emerald-800/80 mt-1 relative font-semibold"
                  style={{ fontSize: 13 }}
                >
                  {g.desc}
                </div>
                <div className="mt-4 flex items-center justify-between relative">
                  <span
                    className="bg-white/80 text-emerald-800 rounded-full px-3 py-1 font-bold"
                    style={{ fontSize: 11 }}
                  >
                    {g.level}
                  </span>
                  <div
                    className={`${g.accent} text-white w-10 h-10 rounded-2xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)]`}
                  >
                    <Play size={16} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* 2. ACTIVITY GAMES CATEGORY */}
      {(category === "all" || category === "activities") && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 font-black text-emerald-900 text-lg">
            🎒 BONUS GAMES
          </div>
          <div
            className={
              compact
                ? "grid grid-cols-1 gap-4"
                : "grid grid-cols-2 xl:grid-cols-3 gap-5"
            }
          >
            {activityGames.map((g) => (
              <motion.button
                key={g.id}
                onClick={() => setActive(g.id)}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`btn-3d text-left rounded-3xl p-5 bg-gradient-to-b ${g.bg} border border-white shadow-[0_8px_0_rgba(16,124,16,0.12)] cursor-pointer relative overflow-hidden`}
              >
                <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/40" />
                <div className="mb-3 relative h-20 flex items-center">
                  {renderGameIcon(g.id)}
                </div>
                <div
                  className="text-emerald-900 relative"
                  style={{ fontSize: 17, fontWeight: 700 }}
                >
                  {g.title}
                </div>
                <div
                  className="text-emerald-800/70 mt-1 relative"
                  style={{ fontSize: 12 }}
                >
                  {g.desc}
                </div>
                <div className="mt-4 flex items-center justify-between relative">
                  <span
                    className="bg-white/70 text-emerald-700 rounded-full px-2.5 py-1"
                    style={{ fontSize: 11 }}
                  >
                    {g.level}
                  </span>
                  <div
                    className={`${g.accent} text-white w-10 h-10 rounded-2xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)]`}
                  >
                    <Play size={16} />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* 3. LKPD CATEGORY */}
      {(category === "all" || category === "lkpd") && (
        <div className="space-y-4 pt-4">
          <div className="flex items-center gap-2 font-black text-sky-900 text-lg">
            📋 LEMBAR KERJA PESERTA DIDIK
          </div>
          <div
            className={
              compact
                ? "grid grid-cols-1 gap-4"
                : "grid grid-cols-1 sm:grid-cols-2 gap-5"
            }
          >
            <motion.button
              onClick={() => setActive("lkpd-individu")}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`btn-3d text-left rounded-3xl p-5 bg-gradient-to-b from-sky-400 to-sky-300 border border-white shadow-[0_8px_0_rgba(14,165,233,0.12)] cursor-pointer relative overflow-hidden`}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/40" />
              <div className="mb-3 relative h-20 flex items-center justify-center">
                <div className="text-6xl drop-shadow-md">👤</div>
              </div>
              <div
                className="text-sky-950 relative"
                style={{ fontSize: 18, fontWeight: 855 }}
              >
                LKPD Individu
              </div>
              <div
                className="text-sky-800/80 mt-1 relative font-semibold"
                style={{ fontSize: 13 }}
              >
                Tugas mandiri peserta didik
              </div>
              <div className="mt-4 flex items-center justify-between relative">
                <span
                  className="bg-white/80 text-sky-800 rounded-full px-3 py-1 font-bold"
                  style={{ fontSize: 11 }}
                >
                  Individu
                </span>
                <div
                  className={`bg-sky-500 text-white w-10 h-10 rounded-2xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)]`}
                >
                  <Play size={16} />
                </div>
              </div>
            </motion.button>

            <motion.button
              onClick={() => setActive("lkpd-kelompok")}
              whileHover={{ y: -8, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 300 }}
              className={`btn-3d text-left rounded-3xl p-5 bg-gradient-to-b from-amber-400 to-amber-300 border border-white shadow-[0_8px_0_rgba(245,158,11,0.12)] cursor-pointer relative overflow-hidden`}
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/40" />
              <div className="mb-3 relative h-20 flex items-center justify-center">
                <div className="text-6xl drop-shadow-md">👥</div>
              </div>
              <div
                className="text-amber-950 relative"
                style={{ fontSize: 18, fontWeight: 855 }}
              >
                LKPD Kelompok
              </div>
              <div
                className="text-amber-800/80 mt-1 relative font-semibold"
                style={{ fontSize: 13 }}
              >
                Proyek Aksi Pahlawan Bumi: Eco Flower
              </div>
              <div className="mt-4 flex items-center justify-between relative">
                <span
                  className="bg-white/80 text-amber-800 rounded-full px-3 py-1 font-bold"
                  style={{ fontSize: 11 }}
                >
                  Kelompok
                </span>
                <div
                  className={`bg-amber-500 text-white w-10 h-10 rounded-2xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.2)]`}
                >
                  <Play size={16} />
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}

export function ZonaBermainCarouselMobile() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string | null>(null);

  const renderActiveGame = () => {
    if (active === "eco-hero")
      return <PerjalananEcoHero onClose={() => setActive(null)} />;
    if (active === "balap")
      return <BalapPemilah onClose={() => setActive(null)} />;
    if (active === "tts")
      return <TekaTekiSilang onClose={() => setActive(null)} />;
    if (active === "cari-kata")
      return <CariKata onClose={() => setActive(null)} />;
    if (active === "lkpd-individu")
      return <LkpdIndividu onClose={() => setActive(null)} />;
    if (active === "lkpd-kelompok")
      return <LkpdKelompok onClose={() => setActive(null)} />;
    if (active === "kuis")
      return (
        <div>
          <button
            onClick={() => setActive(null)}
            className="flex items-center gap-1 text-emerald-700 mb-3 hover:text-emerald-900 transition-colors"
            style={{ fontSize: 13, fontWeight: 600 }}
          >
            <ArrowLeft size={16} /> Kembali ke daftar aktivitas
          </button>
          <MisiKuis />
        </div>
      );
    return null;
  };

  const activeGameContent = renderActiveGame();
  if (activeGameContent) {
    return createPortal(
      <div className="fixed inset-0 z-[999999] bg-white overflow-y-auto flex flex-col items-center justify-center p-0 md:p-4 m-0 h-screen w-screen">
        <div className="w-full h-full md:max-w-5xl relative bg-white md:rounded-3xl shadow-2xl overflow-hidden flex flex-col">
          {activeGameContent}
        </div>
      </div>,
      document.body
    );
  }

  return (
    <div className="space-y-4">
      {/* 1. Main Games Carousel */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div className="text-emerald-950 font-black" style={{ fontSize: 16 }}>
            ⭐ MAIN GAMES
          </div>
          <span className="text-emerald-700" style={{ fontSize: 11 }}>
            Geser →
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-3 scrollbar-none snap-x snap-mandatory">
          {mainGames.map((g) => (
            <motion.button
              key={g.id}
              onClick={() => {
                if (g.id === "ecosort") {
                  navigate("/ecosort");
                } else {
                  setActive(g.id);
                }
              }}
              whileTap={{ scale: 0.96 }}
              className={`min-w-[210px] snap-start rounded-3xl bg-gradient-to-br ${g.bg} p-4 text-left shadow-[0_6px_0_rgba(16,124,16,0.12)] relative overflow-hidden border border-white`}
            >
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/40" />
              <div className="h-16 mb-2 flex items-center scale-90 origin-left">
                {renderGameIcon(g.id)}
              </div>
              <div
                className="mt-2 text-emerald-950 font-extrabold"
                style={{ fontSize: 16 }}
              >
                {g.title}
              </div>
              <div className="flex items-center justify-between mt-3">
                <span
                  className="bg-white/80 text-emerald-800 rounded-full px-2.5 py-0.5 font-bold"
                  style={{ fontSize: 10 }}
                >
                  {g.level}
                </span>
                <div
                  className={`${g.accent} text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}
                >
                  <ChevronRight size={14} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 2. BONUS GAMES Carousel */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <div
            className="text-emerald-900"
            style={{ fontSize: 15, fontWeight: 700 }}
          >
            🎒 BONUS GAMES
          </div>
          <span className="text-emerald-700" style={{ fontSize: 11 }}>
            Geser →
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-2 snap-x snap-mandatory">
          {activityGames.map((g) => (
            <motion.button
              key={g.id}
              onClick={() => setActive(g.id)}
              whileTap={{ scale: 0.96 }}
              className={`min-w-[200px] snap-start rounded-3xl bg-gradient-to-br ${g.bg} p-4 text-left shadow-[0_6px_0_rgba(0,0,0,0.12)] relative overflow-hidden border border-white`}
            >
              <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/40" />
              <div className="h-16 mb-2 flex items-center scale-90 origin-left">
                {renderGameIcon(g.id)}
              </div>
              <div
                className="mt-2 text-emerald-900"
                style={{ fontSize: 15, fontWeight: 700 }}
              >
                {g.title}
              </div>
              <div className="flex items-center justify-between mt-3">
                <span
                  className="bg-white/80 text-emerald-700 rounded-full px-2"
                  style={{ fontSize: 10 }}
                >
                  {g.level}
                </span>
                <div
                  className={`${g.accent} text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}
                >
                  <ChevronRight size={14} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* 3. LKPD */}
      <div>
        <div className="flex items-center justify-between mb-2 mt-4">
          <div
            className="text-sky-900"
            style={{ fontSize: 16, fontWeight: 900 }}
          >
            📋 LEMBAR KERJA PESERTA DIDIK
          </div>
          <span className="text-sky-700 font-medium" style={{ fontSize: 11 }}>
            Geser →
          </span>
        </div>
        <div className="flex gap-3 overflow-x-auto -mx-5 px-5 pb-3 scrollbar-none snap-x snap-mandatory">
          <motion.button
            onClick={() => setActive("lkpd-individu")}
            whileTap={{ scale: 0.96 }}
            className={`min-w-[210px] snap-start rounded-3xl bg-gradient-to-br from-sky-300 to-sky-200 p-4 text-left shadow-[0_6px_0_rgba(14,165,233,0.15)] relative overflow-hidden border border-white`}
          >
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/50" />
            <div className="h-16 mb-2 flex flex-col justify-center origin-left">
              <div className="text-5xl drop-shadow-sm">👤</div>
            </div>
            <div
              className="mt-2 text-sky-950 font-extrabold"
              style={{ fontSize: 16 }}
            >
              LKPD Individu
            </div>
            <div className="flex items-center justify-between mt-3">
              <span
                className="bg-white/80 text-sky-800 rounded-full px-2.5 py-0.5 font-bold"
                style={{ fontSize: 10 }}
              >
                Individu
              </span>
              <div
                className={`bg-sky-500 text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}
              >
                <ChevronRight size={14} />
              </div>
            </div>
          </motion.button>

          <motion.button
            onClick={() => setActive("lkpd-kelompok")}
            whileTap={{ scale: 0.96 }}
            className={`min-w-[210px] snap-start rounded-3xl bg-gradient-to-br from-amber-300 to-amber-200 p-4 text-left shadow-[0_6px_0_rgba(245,158,11,0.15)] relative overflow-hidden border border-white`}
          >
            <div className="absolute -top-4 -right-4 w-20 h-20 rounded-full bg-white/50" />
            <div className="h-16 mb-2 flex flex-col justify-center origin-left">
              <div className="text-5xl drop-shadow-sm">👥</div>
            </div>
            <div
              className="mt-2 text-amber-950 font-extrabold"
              style={{ fontSize: 16 }}
            >
              LKPD Kelompok
            </div>
            <div className="flex items-center justify-between mt-3">
              <span
                className="bg-white/80 text-amber-800 rounded-full px-2.5 py-0.5 font-bold"
                style={{ fontSize: 10 }}
              >
                Kelompok
              </span>
              <div
                className={`bg-amber-500 text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_3px_0_rgba(0,0,0,0.15)]`}
              >
                <ChevronRight size={14} />
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
