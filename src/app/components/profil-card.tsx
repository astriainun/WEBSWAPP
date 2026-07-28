import { useState } from "react";
import { useStore } from "../store";
import {
  Star,
  GraduationCap,
  Trophy,
  Lock,
  Pencil,
  Check,
  LogOut,
  Leaf,
  Globe,
  Recycle,
  Image as ImageIcon,
  User,
  Zap,
} from "lucide-react";
import ecoBestieImg from "../../imports/Eco Bestie.webp";
import ecoHeroImg from "../../imports/Eco Hero.webp";
import {
  AVATAR_OPTIONS_3D,
  AVATAR_BG_OPTIONS,
  getAvatarBgClass,
  AvatarImage,
} from "./avatar-utils";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export const COVER_THEMES = [
  {
    id: "rimbun",
    label: "Rimbun Daun 🌿",
    gradient: "from-emerald-500 via-green-600 to-teal-500",
    desc: "Perpaduan dedaunan rimbun yang asri dan sejuk.",
    icon: "🌿",
  },
  {
    id: "daun_gugur",
    label: "Guguran Daun 🍁",
    gradient: "from-amber-500 via-orange-500 to-yellow-500",
    desc: "Nuansa musim gugur yang hangat dan damai.",
    icon: "🍁",
  },
  {
    id: "hutan",
    label: "Hutan Lestari 🌳",
    gradient: "from-emerald-600 via-green-700 to-emerald-800",
    desc: "Warna hijau gelap megah dari belantara hutan purba.",
    icon: "🌳",
  },
  {
    id: "mint",
    label: "Mint Segar 🍃",
    gradient: "from-teal-400 via-emerald-400 to-cyan-500",
    desc: "Sentuhan mint dingin yang segar didengar mata.",
    icon: "🍃",
  },
  {
    id: "bunga",
    label: "Kebun Bunga 🌸",
    gradient: "from-pink-400 via-emerald-400 to-teal-500",
    desc: "Mekar alami kelopak bunga mawar di bantaran hijau.",
    icon: "🌸",
  },
  {
    id: "softlilac",
    label: "Soft Lilac 🪻",
    gradient: "from-purple-500 via-fuchsia-600 to-purple-500",
    desc: "Nuansa ungu pastel yang lembut dan menenangkan.",
    icon: "🪻",
  },
  {
    id: "y2k",
    label: "Y2K Pink 🦄",
    gradient: "from-pink-500 via-purple-500 to-cyan-500",
    desc: "Warna-warni ceria yang enerjik dari era 2000-an.",
    icon: "🦄",
  },
  {
    id: "cyanblue",
    label: "Cyan Blue 💧",
    gradient: "from-cyan-500 via-sky-600 to-cyan-600",
    desc: "Warna cyan biru yang cerah dan modern.",
    icon: "💧",
  },
  {
    id: "frutiger",
    label: "Frutiger Aero 🫧",
    gradient: "from-sky-400 via-teal-500 to-cyan-500",
    desc: "Estetika tech dengan efek glossy bersih yang memukau.",
    icon: "🫧",
  },
  {
    id: "cutepink",
    label: "Cute Pink 🎀",
    gradient: "from-pink-400 via-rose-500 to-pink-500",
    desc: "Sentuhan merah muda yang manis bagi penyuka warna imut.",
    icon: "🎀",
  },
  {
    id: "neocity",
    label: "Neo City 🌆",
    gradient: "from-fuchsia-700 via-purple-700 to-pink-700",
    desc: "Warna kota neon yang penuh misteri di malam hari.",
    icon: "🌆",
  },
  {
    id: "genxclub",
    label: "Gen X Soft 📻",
    gradient: "from-rose-400 via-fuchsia-400 to-indigo-400",
    desc: "Estetika lofi untuk menemani waktu nyantai berhargamu.",
    icon: "📻",
  },
  {
    id: "oceanbreeze",
    label: "Ocean Breeze 🌊",
    gradient: "from-sky-500 via-cyan-600 to-sky-600",
    desc: "Hembusan angin laut pantai biru yang sangat menyegarkan.",
    icon: "🌊",
  },
  {
    id: "matchalatte",
    label: "Matcha Latte 🍵",
    gradient: "from-lime-500 via-green-600 to-lime-600",
    desc: "Nikmatnya secangkir teh hijau hangat yang menyehatkan.",
    icon: "🍵",
  },
  {
    id: "frozenice",
    label: "Frozen Ice 🧊",
    gradient: "from-sky-300 via-blue-400 to-cyan-400",
    desc: "Hawa dingin dari kebekuan es kristal yang membeku.",
    icon: "🧊",
  },
];

export const AVATAR_DECORATIONS = [
  {
    id: "none",
    label: "Tidak Ada",
    icon: (
      <div className="w-[1em] h-[1em] rounded-full border-2 border-dashed border-slate-300 mx-auto" />
    ),
  },
  {
    id: "crown",
    label: "Mahkota",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md"
      >
        <polygon
          points="10,80 90,80 80,30 65,50 50,20 35,50 20,30"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="30" r="6" fill="#f87171" />
        <circle cx="50" cy="20" r="8" fill="#38bdf8" />
        <circle cx="80" cy="30" r="6" fill="#f87171" />
        <rect x="25" y="65" width="50" height="10" rx="3" fill="#d97706" />
      </svg>
    ),
  },
  {
    id: "cat_ears",
    label: "Telinga Kucing",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md"
      >
        <polygon
          points="10,80 40,80 25,20"
          fill="#f1f5f9"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <polygon points="15,75 35,75 25,35" fill="#fecdd3" />
        <polygon
          points="90,80 60,80 75,20"
          fill="#f1f5f9"
          stroke="#94a3b8"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <polygon points="85,75 65,75 75,35" fill="#fecdd3" />
      </svg>
    ),
  },
  {
    id: "flower",
    label: "Bunga",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md animate-spin-slow"
      >
        <circle cx="50" cy="30" r="15" fill="#f472b6" />
        <circle cx="70" cy="50" r="15" fill="#f472b6" />
        <circle cx="50" cy="70" r="15" fill="#f472b6" />
        <circle cx="30" cy="50" r="15" fill="#f472b6" />
        <circle
          cx="50"
          cy="50"
          r="12"
          fill="#fbbf24"
          stroke="#d97706"
          strokeWidth="2"
        />
      </svg>
    ),
  },
  {
    id: "stars",
    label: "Bintang",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md"
      >
        <polygon
          points="50,10 60,40 90,50 60,60 50,90 40,60 10,50 40,40"
          fill="#fef08a"
          stroke="#eab308"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <polygon
          points="20,20 25,30 35,35 25,40 20,50 15,40 5,35 15,30"
          fill="#fde047"
          stroke="#ca8a04"
          strokeWidth="1"
          strokeLinejoin="round"
          opacity="0.8"
        />
      </svg>
    ),
  },
  {
    id: "halo",
    label: "Cincin Malaikat",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]"
      >
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="15"
          fill="none"
          stroke="#fef08a"
          strokeWidth="8"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="15"
          fill="none"
          stroke="#eab308"
          strokeWidth="3"
        />
      </svg>
    ),
  },
  {
    id: "headphones",
    label: "Headphone",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md"
      >
        <path
          d="M 15 50 C 15 10, 85 10, 85 50"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <rect x="5" y="45" width="20" height="35" rx="10" fill="#334155" />
        <rect x="75" y="45" width="20" height="35" rx="10" fill="#334155" />
        <rect x="25" y="50" width="5" height="25" rx="2" fill="#94a3b8" />
        <rect x="70" y="50" width="5" height="25" rx="2" fill="#94a3b8" />
      </svg>
    ),
  },
];

export const PROFILE_EFFECTS = [
  {
    id: "none",
    label: "Tidak Ada",
    icon: (
      <div className="w-[1em] h-[1em] rounded-full border-2 border-dashed border-slate-300 mx-auto" />
    ),
  },
  {
    id: "confetti",
    label: "Confetti",
    icon: (
      <div className="w-[1em] h-[1em] relative mx-auto">
        <div className="w-[20%] h-[40%] bg-red-400 absolute top-0 left-[20%] rotate-45"></div>
        <div className="w-[30%] h-[30%] bg-blue-400 rounded-full absolute top-[40%] left-[60%]"></div>
        <div className="w-[20%] h-[40%] bg-yellow-400 absolute bottom-[10%] left-[10%] -rotate-12"></div>
        <div className="w-[20%] h-[20%] bg-green-400 absolute top-[10%] left-[50%] rotate-12"></div>
      </div>
    ),
  },
  {
    id: "leaves",
    label: "Daun Gugur",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-sm text-green-600"
      >
        <path
          d="M 50 10 C 90 20, 80 80, 50 90 C 20 80, 10 20, 50 10 Z"
          fill="currentColor"
          opacity="0.8"
        />
        <path
          d="M 50 90 L 50 20"
          stroke="#064e3b"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.4"
        />
      </svg>
    ),
  },
  {
    id: "snow",
    label: "Salju",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-sm text-sky-300"
      >
        <path
          d="M50 10 L50 90 M10 50 L90 50 M20 20 L80 80 M20 80 L80 20"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="50" cy="50" r="10" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "hearts",
    label: "Love",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-md text-rose-500"
      >
        <path
          d="M 50 90 C 50 90, 10 60, 10 35 C 10 15, 35 15, 50 35 C 65 15, 90 15, 90 35 C 90 60, 50 90, 50 90 Z"
          fill="currentColor"
        />
        <path
          d="M 25 35 C 25 25, 35 25, 40 30"
          stroke="#fda4af"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
      </svg>
    ),
  },
  {
    id: "fireflies",
    label: "Kunang-kunang",
    icon: (
      <svg viewBox="0 0 100 100" className="w-[1em] h-[1em] mx-auto">
        <circle
          cx="50"
          cy="50"
          r="15"
          fill="#fef08a"
          className="drop-shadow-[0_0_15px_rgba(250,204,21,1)]"
        />
        <circle cx="50" cy="50" r="6" fill="#ffffff" />
        <circle
          cx="20"
          cy="30"
          r="6"
          fill="#fef08a"
          className="drop-shadow-[0_0_10px_rgba(250,204,21,0.8)]"
        />
        <circle
          cx="80"
          cy="70"
          r="8"
          fill="#fef08a"
          className="drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]"
        />
      </svg>
    ),
  },
  {
    id: "bubbles",
    label: "Gelembung",
    icon: (
      <svg
        viewBox="0 0 100 100"
        className="w-[1em] h-[1em] mx-auto drop-shadow-sm text-sky-300"
      >
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
        />
        <path
          d="M 25 50 A 25 25 0 0 1 50 25"
          fill="none"
          stroke="#e0f2fe"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle
          cx="70"
          cy="20"
          r="10"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
        <circle
          cx="20"
          cy="80"
          r="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
        />
      </svg>
    ),
  },
];

export function ProfilCard({ compact = false }: { compact?: boolean }) {
  const {
    student,
    user,
    setAvatar,
    setAvatarBg,
    setProfileCover,
    updateNickname,
    updateFullName,
    updateKelas,
    updateBio,
    updateStatus,
    updateAvatarDecoration,
    updateProfileEffect,
    resetStudent,
    classLeaderboard,
    pushToast,
    completedNodes,
  } = useStore();
  const [picking, setPicking] = useState(false);
  const [pickerTab, setPickerTab] = useState<
    "avatar" | "background" | "cover" | "decoration" | "effect"
  >("avatar");
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState(student?.nickname || "");
  const [editingFullName, setEditingFullName] = useState(false);
  const [newFullName, setNewFullName] = useState(student?.fullName || "");
  const [editingKelas, setEditingKelas] = useState(false);
  const [newKelas, setNewKelas] = useState(student?.kelas || "");
  const [editingBio, setEditingBio] = useState(false);
  const [newBio, setNewBio] = useState(student?.bio || "");
  const [editingStatus, setEditingStatus] = useState(false);
  const [newStatus, setNewStatus] = useState(student?.status || "");

  if (!student) return null;

  const myEntries = classLeaderboard.filter(
    (e) =>
      e.name.toLowerCase().trim() === student.fullName.toLowerCase().trim(),
  );
  const bestStars = myEntries.reduce((acc, e) => Math.max(acc, e.stars), 0);

  const handleSaveBio = () => {
    updateBio(newBio.trim());
    setEditingBio(false);
    pushToast("Bio berhasil diperbarui!", "success");
  };

  const handleSaveStatus = () => {
    updateStatus(newStatus.trim());
    setEditingStatus(false);
    pushToast("Status berhasil diperbarui!", "success");
  };

  const handleSaveName = () => {
    if (newName.trim()) {
      updateNickname(newName.trim());
      setEditingName(false);
      pushToast("Nama panggilan berhasil diubah!", "success");
    }
  };

  const handleSaveFullName = () => {
    if (newFullName.trim()) {
      updateFullName(newFullName.trim());
      setEditingFullName(false);
      pushToast("Nama lengkap berhasil diubah!", "success");
    }
  };

  const handleSaveKelas = () => {
    if (newKelas.trim()) {
      updateKelas(newKelas.trim());
      setEditingKelas(false);
      pushToast("Kelas berhasil diubah!", "success");
    }
  };

  const currentCoverId = student?.profileCover || "rimbun";
  const selectedTheme =
    COVER_THEMES.find((t) => t.id === currentCoverId) || COVER_THEMES[0];
  const coverBgClass = selectedTheme.gradient;

  const activeDecoration = AVATAR_DECORATIONS.find(
    (d) => d.id === student?.avatarDecoration && d.id !== "none",
  );
  const activeEffect = PROFILE_EFFECTS.find(
    (e) => e.id === student?.profileEffect && e.id !== "none",
  );

  return (
    <div
      className={`card-3d bg-white text-slate-800 relative overflow-hidden shadow-[0_8px_0_#cbd5e1] border-2 border-slate-200 p-0`}
    >
      {/* Cover Background */}
      <div
        className={`h-32 bg-gradient-to-r ${coverBgClass} relative transition-all duration-500 overflow-hidden`}
      >
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        {activeEffect && (
          <div className="absolute inset-0 pointer-events-none grid place-items-center opacity-40">
            <div className="w-full h-full animate-pulse flex flex-wrap gap-4 items-center justify-around opacity-60">
              {Array.from({ length: 12 }).map((_, i) => (
                <span
                  key={i}
                  className="text-3xl animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {activeEffect.icon}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="absolute -bottom-6 w-full h-12 bg-white skew-y-2 origin-bottom-right"></div>
      </div>

      <div className={`relative px-5 pb-5 z-10 ${compact ? "pt-2" : "pt-0"}`}>
        <div className="flex items-end gap-4 -mt-16 mb-4">
          <button
            onClick={() => setPicking((v) => !v)}
            className={`relative rounded-full bg-gradient-to-tr ${getAvatarBgClass(user.avatarBg)} grid place-items-center shadow-lg hover:scale-105 hover:rotate-3 transition-transform ${compact ? "w-20 h-20" : "w-28 h-28"} p-2 border-4 border-white shrink-0`}
            title="Ganti avatar"
          >
            {/* Background pattern overlays */}
            <div className="absolute inset-0 opacity-15 pointer-events-none select-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat rounded-full" />
            <div
              className="absolute bottom-1 left-2.5 text-xs opacity-60 filter drop-shadow z-0 animate-bounce"
              style={{ animationDuration: "4s" }}
            >
              {AVATAR_BG_OPTIONS.find((o) => o.id === user.avatarBg)?.pattern ||
                "🌿"}
            </div>

            {activeDecoration && (
              <div className="absolute -top-4 -right-4 text-4xl z-30 pointer-events-none filter drop-shadow-md animate-pulse">
                {activeDecoration.icon}
              </div>
            )}

            <AvatarImage
              avatar={user.avatar}
              className="w-full h-full object-contain relative z-10 filter drop-shadow-[0_4px_6px_rgba(0,0,0,0.15)] rounded-full"
            />
            <span className="absolute bottom-1 right-1 bg-emerald-600 text-white rounded-full w-8 h-8 grid place-items-center shadow-md border-2 border-white z-20">
              <Pencil size={14} />
            </span>
          </button>

          <div className="mb-2">
            {editingKelas ? (
              <div className="flex items-center gap-1.5 bg-emerald-50 rounded-full px-2.5 py-0.5 border-2 border-emerald-400">
                <GraduationCap size={12} className="text-emerald-700" />
                <input
                  autoFocus
                  value={newKelas}
                  onChange={(e) => setNewKelas(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSaveKelas()}
                  className="bg-transparent text-emerald-900 font-bold outline-none w-16"
                  style={{ fontSize: 11 }}
                  placeholder="Kelas..."
                />
                <button
                  onClick={handleSaveKelas}
                  className="bg-emerald-500 text-white rounded-full p-0.5 hover:bg-emerald-600 shadow-sm flex items-center justify-center"
                >
                  <Check size={10} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setNewKelas(student.kelas);
                  setEditingKelas(true);
                }}
                className="bg-emerald-100 text-emerald-800 rounded-full px-2.5 py-0.5 inline-flex items-center gap-1.5 font-bold shadow-sm border border-emerald-200 hover:bg-emerald-200 hover:scale-[1.03] transition-all group cursor-pointer"
                style={{ fontSize: 11 }}
                title="Edit Kelas"
              >
                <GraduationCap size={12} /> Kelas {student.kelas}
                <Pencil
                  size={8}
                  className="opacity-45 group-hover:opacity-100 transition-opacity text-emerald-850"
                />
              </button>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          {editingName ? (
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-slate-400">
                Username:
              </span>
              <input
                autoFocus
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveName()}
                className="bg-slate-100 text-slate-800 border-2 border-emerald-400 rounded-lg px-2 py-1 outline-none w-full max-w-[200px]"
                style={{ fontSize: compact ? 16 : 20, fontWeight: 800 }}
              />
              <button
                onClick={handleSaveName}
                className="bg-emerald-500 text-white rounded-lg p-1.5 hover:bg-emerald-600 shadow-sm"
              >
                <Check size={14} />
              </button>
            </div>
          ) : (
            <div
              className="truncate flex items-center gap-2 mb-1 text-slate-800"
              style={{
                fontSize: compact ? 18 : 24,
                fontWeight: 900,
                lineHeight: 1.15,
              }}
            >
              <span
                className="cursor-pointer group flex items-center gap-1"
                onClick={() => {
                  setNewName(student.nickname);
                  setEditingName(true);
                }}
              >
                {student.nickname}
                <Pencil
                  size={14}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400"
                />
              </span>

              {editingStatus ? (
                <div className="flex items-center gap-1 ml-2">
                  <input
                    autoFocus
                    maxLength={32}
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSaveStatus()}
                    placeholder="📝 Apa kabarmu?"
                    className="bg-white text-slate-600 border border-emerald-400 rounded-full px-3 py-1 outline-none text-[12px] font-bold shadow-inner"
                  />
                  <button
                    onClick={handleSaveStatus}
                    className="bg-emerald-500 text-white rounded-full p-1 hover:bg-emerald-600 shadow-sm"
                  >
                    <Check size={12} />
                  </button>
                </div>
              ) : (
                <div
                  className={`ml-2 cursor-pointer group flex items-center gap-1 px-3 py-1 rounded-full text-[12px] font-bold transition-all shadow-sm ${student.status ? "bg-white border text-slate-700 hover:bg-slate-50" : "bg-slate-100 border border-dashed border-slate-300 text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`}
                  onClick={() => {
                    setNewStatus(student.status || "");
                    setEditingStatus(true);
                  }}
                >
                  <span className="truncate max-w-[120px]">
                    {student.status || "📝 Add status"}
                  </span>
                  <Pencil
                    size={10}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400"
                  />
                </div>
              )}
            </div>
          )}

          {editingFullName ? (
            <div className="flex items-center gap-2 mb-3">
              <Lock size={12} className="text-slate-400" />
              <input
                autoFocus
                value={newFullName}
                onChange={(e) => setNewFullName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveFullName()}
                className="bg-slate-100 text-slate-600 border-2 border-emerald-400 rounded-lg px-2 py-1 outline-none w-full max-w-[250px]"
                style={{ fontSize: 13, fontWeight: 600 }}
              />
              <button
                onClick={handleSaveFullName}
                className="bg-emerald-500 text-white rounded-lg p-1 hover:bg-emerald-600 shadow-sm"
              >
                <Check size={12} />
              </button>
            </div>
          ) : (
            <div
              className="text-slate-500 truncate flex items-center gap-1.5 mb-0.5 cursor-pointer group"
              style={{ fontSize: 13, fontWeight: 600 }}
              onClick={() => {
                setNewFullName(student.fullName);
                setEditingFullName(true);
              }}
            >
              <Lock size={12} /> {student.fullName}
              <Pencil
                size={10}
                className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-400"
              />
            </div>
          )}

          {/* Student Email */}
          <div className="text-slate-400 mb-2 truncate" style={{ fontSize: 12, fontWeight: 600 }}>
            {student.email || "Belum ada email"}
          </div>

          {editingBio ? (
            <div className="flex items-center gap-2 mb-3">
              <input
                autoFocus
                maxLength={80}
                value={newBio}
                onChange={(e) => setNewBio(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveBio()}
                placeholder="Tulis bio singkatmu..."
                className="bg-slate-100 text-slate-600 border border-emerald-400 rounded-lg px-2 py-1 outline-none w-full max-w-[250px] text-xs font-medium"
              />
              <button
                onClick={handleSaveBio}
                className="bg-emerald-500 text-white rounded-lg p-1 hover:bg-emerald-600 shadow-sm"
              >
                <Check size={12} />
              </button>
            </div>
          ) : (
            <div
              className={`text-sm mb-3 cursor-pointer group flex items-start gap-1 p-2 rounded-lg -ml-2 transition-colors ${student.bio ? "text-slate-600 hover:bg-slate-50" : "text-slate-400 hover:bg-slate-50 border border-dashed border-slate-300"}`}
              onClick={() => {
                setNewBio(student.bio || "");
                setEditingBio(true);
              }}
            >
              <div className="flex-1 break-words leading-tight">
                {student.bio || "Tambahkan bio..."}
              </div>
              <Pencil
                size={12}
                className={`shrink-0 transition-opacity ${student.bio ? "opacity-0 group-hover:opacity-100 text-slate-400" : "opacity-50"}`}
              />
            </div>
          )}

          <div className="flex items-center gap-2 flex-wrap bg-slate-50 rounded-xl p-3 border border-slate-100">
            <span
              className="bg-white text-slate-700 rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 shadow-sm border border-slate-200"
              style={{ fontSize: 12, fontWeight: 700 }}
            >
              <Star size={14} className="fill-amber-400 text-amber-500" />{" "}
              {user.xp.toLocaleString()} XP
            </span>
            <span
              className="bg-white text-slate-700 rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 shadow-sm border border-slate-200"
              style={{ fontSize: 12, fontWeight: 700 }}
            >
              <Trophy size={14} className="text-amber-500" /> Skor terbaik:{" "}
              {bestStars}⭐
            </span>
          </div>
        </div>
      </div>

      {picking && (
        <div className="relative mt-3 mx-5 bg-slate-50 text-slate-800 rounded-3xl p-5 shadow-inner border border-slate-150">
          {/* Header with Close */}
          <div className="flex items-center justify-between mb-4">
            <div className="text-slate-800 font-black" style={{ fontSize: 14 }}>
              🎯 Kustomisasi Profil Karakter
            </div>
            <button
              onClick={() => setPicking(false)}
              className="text-emerald-700 bg-emerald-100 hover:bg-emerald-200 rounded-full px-3 py-1 inline-flex items-center gap-1 font-extrabold cursor-pointer transition-all hover:scale-105"
              style={{ fontSize: 11 }}
            >
              <Check size={13} /> Selesai
            </button>
          </div>

          {/* Sub-tabs Selection */}
          <div className="flex gap-2 p-1 bg-slate-200/60 rounded-xl mb-4 border border-slate-200 flex-wrap">
            <button
              onClick={() => setPickerTab("avatar")}
              className={`flex-1 min-w-[30%] py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${pickerTab === "avatar" ? "bg-white text-emerald-600 shadow ring-1 ring-emerald-100" : "text-slate-500 hover:text-slate-800"}`}
            >
              <User size={13} className={pickerTab === "avatar" ? "animate-pulse" : ""} />
              Karakter
            </button>
            <button
              onClick={() => setPickerTab("background")}
              className={`flex-1 min-w-[30%] py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${pickerTab === "background" ? "bg-white text-blue-600 shadow ring-1 ring-blue-100" : "text-slate-500 hover:text-slate-800"}`}
            >
              <ImageIcon size={13} className={pickerTab === "background" ? "animate-bounce" : ""} />
              Tempat
            </button>
            <button
              onClick={() => setPickerTab("cover")}
              className={`flex-1 min-w-[30%] py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${pickerTab === "cover" ? "bg-white text-amber-600 shadow ring-1 ring-amber-100" : "text-slate-500 hover:text-slate-800"}`}
            >
              <Leaf size={13} className={pickerTab === "cover" ? "animate-spin-slow" : ""} />
              Sampul
            </button>
            <button
              onClick={() => setPickerTab("decoration")}
              className={`flex-1 min-w-[45%] mt-1 py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${pickerTab === "decoration" ? "bg-white text-purple-600 shadow ring-1 ring-purple-100" : "text-slate-500 hover:text-slate-800"}`}
            >
              <Sparkles size={13} className={pickerTab === "decoration" ? "animate-pulse" : ""} />
              Dekorasi
            </button>
            <button
              onClick={() => setPickerTab("effect")}
              className={`flex-1 min-w-[45%] mt-1 py-2 rounded-lg text-[10px] font-black transition-all flex items-center justify-center gap-1.5 ${pickerTab === "effect" ? "bg-white text-rose-600 shadow ring-1 ring-rose-100" : "text-slate-500 hover:text-slate-800"}`}
            >
              <Zap size={13} className={pickerTab === "effect" ? "animate-bounce" : ""} />
              Efek Profil
            </button>
          </div>

          {pickerTab === "avatar" ? (
            <div className="space-y-3">
              <div className="text-slate-500 text-[11px] font-bold">
                Pilih karakter 3D favoritmu:
              </div>
              <div className="grid grid-cols-5 gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                {AVATAR_OPTIONS_3D.map((e) => (
                  <button
                    key={e}
                    onClick={() => {
                      setAvatar(e);
                      pushToast(`Avatar berhasil diubah!`, "success");
                    }}
                    className={`aspect-square rounded-2xl grid place-items-center transition-all p-1.5 cursor-pointer relative ${user.avatar === e ? "bg-emerald-500 ring-4 ring-emerald-200 scale-105 shadow-md" : "bg-white hover:bg-slate-100 border border-slate-200 hover:scale-105"}`}
                  >
                    <AvatarImage
                      avatar={e}
                      className="w-10 h-10 object-contain drop-shadow-sm"
                    />
                    {user.avatar === e && (
                      <span className="absolute -top-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 border border-white">
                        <Check size={8} />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ) : pickerTab === "background" ? (
            <div className="space-y-3">
              <div className="text-slate-500 text-[11px] font-bold">
                Pilih latar belakang tempat berlatih karaktermu:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 custom-scrollbar">
                {AVATAR_BG_OPTIONS.map((bg) => {
                  const isActive = user.avatarBg === bg.id;
                  return (
                    <button
                      key={bg.id}
                      onClick={() => {
                        setAvatarBg(bg.id);
                        pushToast(
                          `Latar belakang diubah ke ${bg.label}!`,
                          "success",
                        );
                      }}
                      className={`relative overflow-hidden rounded-2xl p-3 text-left transition-all border-2 cursor-pointer flex items-center gap-3 hover:scale-[1.02] ${isActive ? "border-emerald-500 bg-white shadow-md ring-2 ring-emerald-200" : "border-slate-200 bg-white hover:bg-slate-50"}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl shrink-0 bg-gradient-to-tr ${bg.gradient} grid place-items-center shadow-inner relative overflow-hidden`}
                      >
                        <span className="text-2xl relative z-10 filter drop-shadow">
                          {bg.emoji}
                        </span>
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-slate-800 text-xs flex items-center gap-1">
                          {bg.label}
                          {isActive && (
                            <span className="bg-emerald-100 text-emerald-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full border border-emerald-300">
                              Aktif
                            </span>
                          )}
                        </div>
                        <div className="text-slate-550 text-[10px] leading-tight mt-0.5 truncate">
                          {bg.description}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : pickerTab === "cover" ? (
            <div className="space-y-3">
              <div className="text-slate-500 text-[11px] font-bold">
                Pilih tema sampul profil:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto p-1 custom-scrollbar">
                {COVER_THEMES.map((theme) => {
                  const isActive =
                    student.profileCover === theme.id ||
                    (!student.profileCover && theme.id === "rimbun");
                  return (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setProfileCover(theme.id);
                        pushToast(
                          `Sampul profil diubah ke ${theme.label}!`,
                          "success",
                        );
                      }}
                      className={`relative overflow-hidden rounded-2xl p-3 text-left transition-all border-2 cursor-pointer flex items-center gap-3 hover:scale-[1.02] ${isActive ? "border-emerald-500 bg-white shadow-md ring-2 ring-emerald-200" : "border-slate-200 bg-white hover:bg-slate-50"}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl shrink-0 bg-gradient-to-tr ${theme.gradient} grid place-items-center shadow-inner relative overflow-hidden`}
                      >
                        <span className="text-2xl relative z-10 filter drop-shadow">
                          {theme.icon}
                        </span>
                        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-extrabold text-slate-800 text-xs flex items-center gap-1">
                          {theme.label}
                          {isActive && (
                            <span className="bg-emerald-100 text-emerald-700 text-[9px] font-extrabold px-1.5 py-0.2 rounded-full border border-emerald-300">
                              Aktif
                            </span>
                          )}
                        </div>
                        <div className="text-slate-550 text-[10px] leading-tight mt-0.5 truncate">
                          {theme.desc}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : pickerTab === "decoration" ? (
            <div className="space-y-3">
              <div className="text-slate-500 text-[11px] font-bold">
                Beri hiasan lucu di avatarmu:
              </div>
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                {AVATAR_DECORATIONS.map((dec) => {
                  const isActive =
                    (student.avatarDecoration || "none") === dec.id;
                  return (
                    <button
                      key={dec.id}
                      onClick={() => {
                        updateAvatarDecoration(dec.id);
                        pushToast(`Dekorasi diubah!`, "success");
                      }}
                      className={`aspect-square rounded-2xl grid place-items-center transition-all p-1.5 cursor-pointer relative ${isActive ? "bg-emerald-500 ring-4 ring-emerald-200 scale-105 shadow-md" : "bg-white hover:bg-slate-100 border border-slate-200 hover:scale-105"}`}
                    >
                      <span className="text-3xl filter drop-shadow-sm">
                        {dec.icon}
                      </span>
                      <div
                        className={`text-[10px] font-bold mt-1 max-w-full truncate ${isActive ? "text-white" : "text-slate-500"}`}
                      >
                        {dec.label}
                      </div>
                      {isActive && (
                        <span className="absolute -top-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 border border-white">
                          <Check size={8} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-slate-500 text-[11px] font-bold">
                Pilih efek meriah di profilmu:
              </div>
              <div className="grid grid-cols-4 gap-2 max-h-48 overflow-y-auto p-1 custom-scrollbar">
                {PROFILE_EFFECTS.map((eff) => {
                  const isActive = (student.profileEffect || "none") === eff.id;
                  return (
                    <button
                      key={eff.id}
                      onClick={() => {
                        updateProfileEffect(eff.id);
                        pushToast(`Efek profil diubah!`, "success");
                      }}
                      className={`aspect-square rounded-2xl grid place-items-center transition-all p-1.5 cursor-pointer relative ${isActive ? "bg-emerald-500 ring-4 ring-emerald-200 scale-105 shadow-md" : "bg-white hover:bg-slate-100 border border-slate-200 hover:scale-105"}`}
                    >
                      <span className="text-3xl filter drop-shadow-sm">
                        {eff.icon}
                      </span>
                      <div
                        className={`text-[10px] font-bold mt-1 max-w-full truncate ${isActive ? "text-white" : "text-slate-500"}`}
                      >
                        {eff.label}
                      </div>
                      {isActive && (
                        <span className="absolute -top-1 -right-1 bg-emerald-600 text-white rounded-full p-0.5 border border-white">
                          <Check size={8} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div
            className="mt-4 flex items-center gap-1.5 text-slate-400 font-medium px-1"
            style={{ fontSize: 11 }}
          >
            <Lock size={10} /> Kamu bisa ubah avatarmu, latar tempat, dan nama
            kapan saja!
          </div>
        </div>
      )}

      <style>{`
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); opacity: 0; }
          50% { opacity: 0.5; }
          100% { transform: translateX(100%) rotate(45deg); opacity: 0; }
        }
        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(25px) rotate(0deg); opacity: 0.8; }
          100% { transform: rotate(360deg) translateX(25px) rotate(-360deg); opacity: 0.8; }
        }
        .animate-shine {
          animation: shine 3s infinite;
        }
        .animate-orbit {
          animation: orbit 4s linear infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}</style>
    </div>
  );
}
