import { useEffect, useMemo } from "react";
import { motion } from "motion/react";
import {
  ChevronRight,
  Home,
  Compass,
  Image as LucideImage,
  User,
  MessageSquare,
  Settings,
  BookOpen,
  ClipboardList,
  Trophy,
  Users,
  LineChart,
  Gift,
  LucideIcon,
} from "lucide-react";
import { TabId, useStore } from "../store";
import { playSFX } from "../utils/sfx";
import { useNavTheme } from "../nav-theme-context";
import { ProfilCard } from "./profil-card";
import { AvatarImage, getAvatarBgClass } from "./avatar-utils";
import { Icon3D } from "./icon3d";
import daunWebswapImg from "../../imports/Daun_Webswap.webp";
import { NotificationBell } from "./notification-bell";
import { ZonaBermainCarouselMobile } from "./pages/zona-bermain";
import { Refleksi } from "./pages/refleksi";
import { MisiKuis, Asesmen } from "./pages/misi-kuis";
import { PojokPintar } from "./pages/pojok-pintar";
import { PapanSkor } from "./pages/papan-skor";
import { Diskusi } from "./pages/diskusi";
import { DaftarSiswa } from "./pages/daftar-siswa";
import { ActivitySection } from "./pages/activity-pertemuan";
import { PetaPerjalanan } from "./pages/peta-perjalanan";
import { Misi } from "./pages/misi-harian";

import { ProfilSaya } from "./pages/profil-saya";
import { PengenalanMaskot } from "./pages/pengenalan-maskot";

import { GaleriKarya } from "./pages/galeri-karya";
import { ModulAjarGuru } from "./pages/modul-ajar-guru";
import { Pengaturan } from "./pages/pengaturan";
import { RiwayatAktivitas } from "./pages/riwayat-aktivitas";
import { KelompokBelajar } from "./pages/kelompok-belajar";
import { AdministrasiGuru } from "./pages/administrasi-guru";
import { RewardPage } from "./pages/reward-page";

const NAV_TABS_BASE: {
  id: TabId;
  label: string;
  icon: string;
  primary?: boolean;
}[] = [
  { id: "beranda", label: "Beranda", icon: "seedling", primary: true },
  { id: "zona", label: "Aktivitas", icon: "recycle" },
  { id: "galeri", label: "Galeri", icon: "clover" },
  { id: "pojok", label: "Karakter", icon: "book" },
  { id: "asesmen", label: "Soal", icon: "clipboard" },
  { id: "diskusi", label: "Diskusi", icon: "message" },
  { id: "aktivitas", label: "Riwayat", icon: "chart_with_upwards_trend" },
  { id: "kelompok", label: "Kelompok", icon: "users" },
  { id: "skor", label: "Skor", icon: "trophy" },
  { id: "reward", label: "Reward", icon: "gift" },
  { id: "siswa", label: "Siswa", icon: "users" },
  { id: "profil", label: "Profil", icon: "herb" },
  { id: "pengaturan", label: "Pengaturan", icon: "settings" },
];

const NAV_ICON_MAP: Record<string, LucideIcon> = {
  seedling: Home,
  recycle: Compass,
  clover: LucideImage,
  herb: User,
  message: MessageSquare,
  settings: Settings,
  book: BookOpen,
  clipboard: ClipboardList,
  trophy: Trophy,
  gift: Gift,
  users: Users,
  chart_with_upwards_trend: LineChart,
};

function Glassmorphic3DIcon({
  iconName,
  isActive,
  theme,
}: {
  iconName: string;
  isActive: boolean;
  theme: any;
}) {
  const IconComponent = NAV_ICON_MAP[iconName] || Home;

  const themeMap: Record<string, { base: string; dark: string; rgb: string }> =
    {
      seedling: {
        base: "text-emerald-500",
        dark: "text-emerald-800",
        rgb: "16, 185, 129",
      },
      recycle: {
        base: "text-sky-500",
        dark: "text-sky-800",
        rgb: "14, 165, 233",
      },
      clover: {
        base: "text-teal-500",
        dark: "text-teal-800",
        rgb: "20, 184, 166",
      },
      herb: {
        base: "text-amber-500",
        dark: "text-amber-800",
        rgb: "245, 158, 11",
      },
      message: {
        base: "text-indigo-500",
        dark: "text-indigo-800",
        rgb: "99, 102, 241",
      },
      settings: {
        base: "text-slate-500",
        dark: "text-slate-800",
        rgb: "100, 116, 139",
      },
      book: {
        base: "text-rose-500",
        dark: "text-rose-800",
        rgb: "244, 63, 94",
      },
      clipboard: {
        base: "text-cyan-500",
        dark: "text-cyan-800",
        rgb: "6, 182, 212",
      },
      trophy: {
        base: "text-yellow-500",
        dark: "text-yellow-800",
        rgb: "234, 179, 8",
      },
      gift: {
        base: "text-amber-400",
        dark: "text-amber-700",
        rgb: "251, 191, 36",
      },
      users: {
        base: "text-blue-500",
        dark: "text-blue-800",
        rgb: "59, 130, 246",
      },
    };

  const t = themeMap[iconName] || themeMap.seedling;

  return (
    <div className="relative flex flex-col items-center justify-center p-1 w-14 h-14">
      {isActive && (
        <div
          className="absolute inset-0 rounded-full filter blur-[12px] opacity-50 animate-pulse bg-current"
          style={{ color: `rgb(${t.rgb})` }}
        />
      )}

      <div
        className={`relative w-[48px] h-[48px] rounded-[18px] flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] overflow-hidden ${
          isActive
            ? "scale-110 -translate-y-1.5"
            : "scale-95 hover:scale-100 opacity-80"
        }`}
        style={{
          background: isActive
            ? "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.4) 100%)"
            : "rgba(255,255,255,0.15)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: isActive
            ? "1.5px solid rgba(255,255,255,0.9)"
            : "1.5px solid rgba(255,255,255,0.3)",
          boxShadow: isActive
            ? `0 6px 0 0 rgba(${t.rgb}, 0.25), 0 10px 20px -4px rgba(${t.rgb}, 0.45), inset 0 4px 6px rgba(255,255,255,0.9), inset 0 -3px 5px rgba(0,0,0,0.06)`
            : `0 3px 0 0 rgba(255,255,255,0.15), 0 4px 8px -2px rgba(0,0,0,0.05), inset 0 2px 4px rgba(255,255,255,0.4)`,
        }}
      >
        {/* Crisp soft lighting edge top */}
        <div className="absolute top-0.5 inset-x-1.5 h-[2.5px] bg-gradient-to-r from-transparent via-white/80 to-transparent rounded-full opacity-70" />

        <div className="relative flex items-center justify-center w-full h-full">
          {/* Depth dimension for icon - extruded look */}
          <IconComponent
            className={`absolute transition-all duration-300 ${t.dark}`}
            size={isActive ? 24 : 20}
            strokeWidth={isActive ? 3 : 2}
            fill={isActive ? "currentColor" : "none"}
            style={{
              top: isActive ? "53%" : "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              opacity: isActive ? 0.35 : 0.05,
              filter: "blur(0.5px)",
            }}
          />

          {/* Fake rim lighting for 3D bevel on icon */}
          {isActive && (
            <IconComponent
              className={`absolute transition-all duration-300 text-white`}
              size={24}
              strokeWidth={3}
              style={{
                top: "47%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                opacity: 0.9,
              }}
            />
          )}

          {/* Main top icon layer - transparent fill for internal glassy reflection */}
          <IconComponent
            className={`relative z-10 transition-all duration-300 ${
              isActive ? t.base : "text-slate-500"
            }`}
            size={isActive ? 24 : 20}
            strokeWidth={isActive ? 2.5 : 2}
            fill={isActive ? `rgba(${t.rgb}, 0.15)` : "none"}
            style={{
              filter: isActive
                ? `drop-shadow(0 2px 4px rgba(${t.rgb},0.4))`
                : "none",
            }}
          />
        </div>
      </div>

      {/* Playful Dot Indicator */}
      {isActive && (
        <div
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full shadow-sm animate-bounce"
          style={{
            backgroundColor: `rgb(${t.rgb})`,
            boxShadow: `0 0 6px rgb(${t.rgb})`,
          }}
        />
      )}
    </div>
  );
}

export function WebswapMobile({ initialTab }: { initialTab?: TabId }) {
  return <WebswapMobileInner initialTab={initialTab} />;
}

function WebswapMobileInner({ initialTab }: { initialTab?: TabId }) {
  const {
    tab,
    setTab,
    user,
    pushToast,
    student,
    markNodeCompleted,
    unreadDiscussionsCount,
  } = useStore();
  const { theme } = useNavTheme();

  useEffect(() => {
    if (initialTab) setTab(initialTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const navTabs = useMemo(() => {
    if (student?.kelas === "Guru") {
      return [
        { id: "asesmen" as TabId, label: "Hasil Soal Siswa", icon: "clipboard", gradient: "linear-gradient(to bottom,#38bdf8,#06b6d4)" },
        { id: "galeri" as TabId, label: "Galeri Karya", icon: "clover", gradient: "linear-gradient(to bottom,#fb7185,#ec4899)" },
        { id: "zona" as TabId, label: "Hasil Aktivitas", icon: "recycle", gradient: "linear-gradient(to bottom,#a3e635,#16a34a)" },
        { id: "diskusi" as TabId, label: "Diskusi", icon: "message", gradient: "linear-gradient(to bottom,#2dd4bf,#059669)" },
        { id: "aktivitas" as TabId, label: "Riwayat", icon: "chart_with_upwards_trend", gradient: "linear-gradient(to bottom,#f59e0b,#d97706)" },
        { id: "kelompok" as TabId, label: "Kelompok", icon: "users", gradient: "linear-gradient(to bottom,#818cf8,#4f46e5)" },
        { id: "skor" as TabId, label: "Papan Skor", icon: "trophy", gradient: "linear-gradient(to bottom,#fb7185,#ec4899)" },
        { id: "reward" as TabId, label: "Reward", icon: "gift", gradient: "linear-gradient(to bottom,#fcd34d,#fbbf24)" },
        { id: "administrasi" as TabId, label: "Rekap Nilai", icon: "clipboard", gradient: "linear-gradient(to bottom,#8b5cf6,#6d28d9)" },
        { id: "rapor" as TabId, label: "Rapor Siswa", icon: "book", gradient: "linear-gradient(to bottom,#34d399,#059669)" },
        { id: "profil" as TabId, label: "Profil Saya", icon: "herb", gradient: "linear-gradient(to bottom,#34d399,#16a34a)" },
        { id: "pengaturan" as TabId, label: "Pengaturan", icon: "settings", gradient: "linear-gradient(to bottom,#94a3b8,#475569)" },
      ];
    }
    return NAV_TABS_BASE;
  }, [student?.kelas]);

  return (
    <div className="w-full relative flex flex-col min-h-[calc(100vh-45px)] theme-adaptive">
      {/* Floating 3D icon particles - Cute Figma style, no raw emojis! */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {["seedling", "recycle", "star", "leaf", "sparkles"].map(
          (iconName, i) => (
            <motion.div
              key={i}
              style={{
                position: "absolute",
                left: `${(i * 21 + 10) % 85}%`,
                top: `${(i * 15 + 10) % 80}%`,
                width: 18 + (i % 3) * 6,
                height: 18 + (i % 3) * 6,
                opacity: 0.16,
                userSelect: "none",
              }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, -15, 0],
                scale: [1, 1.12, 1],
              }}
              transition={{
                duration: 5 + i * 0.9,
                repeat: Infinity,
                delay: i * 0.4,
                ease: "easeInOut",
              }}
            >
              <Icon3D
                name={iconName}
                className="w-full h-full object-contain filter saturate-150 brightness-105 drop-shadow-[0_2px_4px_rgba(16,185,129,0.2)]"
              />
            </motion.div>
          ),
        )}
      </div>

      {/* Header */}
      <header
        className="px-5 pt-4 pb-3 flex items-center justify-between relative"
        style={{ zIndex: 9950 }}
      >
        <motion.button
          onClick={() => setTab("beranda")}
          className="flex items-center gap-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="w-10 h-10 rounded-full flex items-center justify-center shadow-md overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
              filter: theme.logoGlow,
            }}
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={daunWebswapImg}
              alt="WEBSWAP Logo"
              className="w-8 h-8 object-contain"
            />
          </motion.div>
          <div
            style={{ fontWeight: 800, fontSize: 18, color: theme.headingColor }}
          >
            WEB
            <span
              style={{
                background: theme.accentGradient,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              SWAP
            </span>
          </div>
        </motion.button>
        <div className="flex items-center gap-2">
          <NotificationBell size="sm" />
          <motion.button
            onClick={() => {
              setTab("profil");
              playSFX("click");
            }}
            className={`btn-3d w-10 h-10 rounded-xl bg-gradient-to-tr ${getAvatarBgClass(user.avatarBg)} grid place-items-center p-1 shadow-[0_4px_0_0_#059669] overflow-hidden relative`}
            whileHover={{ scale: 1.05 }}
          >
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
            <AvatarImage
              avatar={user.avatar}
              className="w-full h-full object-contain relative z-10 filter drop-shadow-sm"
            />
          </motion.button>
        </div>
      </header>

      {/* Scroll body */}
      <div
        className="flex-1 overflow-y-auto px-5 pb-28 pt-2 space-y-4 relative"
        style={{ zIndex: 10 }}
      >
        {tab === "panduan" && <ActivitySection />}
        {tab === "modul-ajar-guru" && <ModulAjarGuru />}
        {tab === "administrasi" && <AdministrasiGuru />}
        {tab === "kelompok" && <KelompokBelajar />}
        {tab === "aktivitas" && <RiwayatAktivitas />}
        {tab === "zona" && (
          <div className="space-y-6">
            {student?.kelas !== "Guru" && <ZonaBermainCarouselMobile />}
            <div
              className={
                student?.kelas !== "Guru"
                  ? "pt-6 border-t border-emerald-100"
                  : ""
              }
            >
              <Refleksi />
            </div>
          </div>
        )}
        {tab === "beranda" && (
          <>
            <WelcomeBanner />
            <ProgressRingRow />
            <PetaPerjalanan
              onSelectNode={(nodeId) => {
                markNodeCompleted(nodeId);
              }}
            />
          </>
        )}
        {tab === "galeri" && <GaleriKarya />}
        {tab === "pojok" && <PojokPintar />}
        {tab === "asesmen" &&
          (student?.kelas === "Guru" ? <AdministrasiGuru /> : <Asesmen />)}
        {tab === "diskusi" && <Diskusi />}
        {tab === "skor" && <PapanSkor />}
        {tab === "siswa" && <DaftarSiswa />}
        {tab === "rapor" && <DaftarSiswa />}
        {tab === "profil" && <ProfilSaya />}
        {tab === "reward" && <RewardPage />}
        {tab === "pengaturan" && <Pengaturan />}

        <div
          className="text-center text-emerald-700/50 pt-6 pb-2 font-bold"
          style={{ fontSize: 11 }}
        >
          © 2026 WEBSWAP
        </div>
      </div>

      {/* Bottom nav - Premium Glassy & Isometric Figma-Style Interactive 3D Dock! */}
      <div
        className="fixed bottom-0 left-0 right-0 px-4 pb-6 pt-6 pointer-events-none"
        style={{
          zIndex: 50,
          background: `linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0.7), transparent)`,
        }}
      >
        <div
          className="backdrop-blur-xl rounded-[30px] border-[3px] px-2.5 py-3 flex items-center justify-start gap-3 relative pointer-events-auto max-w-md mx-auto transition-all overflow-x-auto custom-scrollbar::-webkit-scrollbar custom-scrollbar"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.45)",
            borderColor: "rgba(255, 255, 255, 0.65)",
            boxShadow:
              "0 20px 45px rgba(0, 0, 0, 0.08), inset 0 3px 6px rgba(255, 255, 255, 0.6), inset 0 -3px 6px rgba(0, 0, 0, 0.03)",
            scrollbarWidth: "none" /* Firefox */,
            msOverflowStyle: "none" /* IE and Edge */,
          }}
        >
          <style>{`
            .custom-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {navTabs.map((t) => {
            const isActive = tab === t.id;
            const onClick = () => {
              setTab(t.id);
              playSFX("pop");
            };

            return (
              <button
                key={t.id}
                onClick={onClick}
                className="flex flex-col items-center gap-1.5 px-0.5 py-1 min-w-[48px] relative cursor-pointer group active:scale-95 transition-all text-center select-none"
                style={{ WebkitTapHighlightColor: "transparent" }}
              >
                <div className="relative">
                  {/* WhatsApp-style Red Badge */}
                  {t.id === "diskusi" && unreadDiscussionsCount > 0 && (
                    <span
                      className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] rounded-full bg-rose-500 text-white flex items-center justify-center font-black animate-bounce shadow-md border-2 border-white z-50 text-[8px]"
                      style={{ boxShadow: "0 4px 6px rgba(244,63,94,0.3)" }}
                    >
                      {unreadDiscussionsCount > 99
                        ? "99+"
                        : unreadDiscussionsCount}
                    </span>
                  )}

                  {/* Glowing Aura for Active Tab */}
                  {isActive && (
                    <motion.div
                      layoutId="activeTabGlow"
                      className="absolute -inset-1.5 rounded-[22px] blur-md opacity-80 z-0"
                      style={{ background: theme.accentGradient }}
                    />
                  )}

                  <Glassmorphic3DIcon
                    iconName={t.icon}
                    isActive={isActive}
                    theme={theme}
                  />
                </div>

                <span
                  className="font-black text-[9px] md:text-[9.5px] tracking-wide mt-1 transition-colors duration-200 z-10"
                  style={{
                    color: isActive ? theme.headingColor : theme.mutedColor,
                    textShadow: isActive
                      ? "0 1px 2px rgba(255,255,255,0.5)"
                      : "none",
                  }}
                >
                  {t.label}
                </span>

                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicatorDot"
                    className="absolute -bottom-1 w-2.5 h-1.5 rounded-full filter blur-[0.5px]"
                    style={{
                      background: theme.accentGradient,
                      boxShadow: `0 0 8px ${theme.accentColor || "#10b981"}`,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WelcomeBanner() {
  const { user, student, setTab } = useStore();
  const { theme } = useNavTheme();
  const greet = student?.nickname || user.name;
  return (
    <div
      className="card-3d p-4 text-white relative overflow-hidden shadow-[0_8px_0_rgba(0,0,0,0.1)] border-none"
      style={{ background: theme.accentGradient }}
    >
      <motion.div
        className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-white/15"
        animate={{ scale: [1, 1.15, 1], rotate: [0, 360] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />
      <div className="flex items-start gap-3 relative">
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 5, -5, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
        >
          <Icon3D name="seedling" className="w-12 h-12" />
        </motion.div>
        <div>
          <div
            className="flex items-center gap-1 flex-wrap"
            style={{ fontSize: 14, fontWeight: 800 }}
          >
            <Icon3D
              name="sparkles"
              className="w-[18px] h-[18px] animate-pulse inline-block mr-0.5 filter brightness-110 saturate-125"
            />
            Misi Hari Ini
          </div>
          <div
            className="flex items-center gap-1 flex-wrap mt-1"
            style={{ fontSize: 13, fontWeight: 700 }}
          >
            Halo, {greet}!
          </div>
          <div className="text-white/90 mt-0.5" style={{ fontSize: 12 }}>
            Selesaikan 3 misi pemilahan sampah & dapatkan lencana baru!
          </div>
          <div className="mt-3 flex items-center gap-2">
            <motion.button
              onClick={() => {
                setTab("zona");
                playSFX("sparkle");
              }}
              className="bg-white rounded-2xl px-4 py-2 flex items-center gap-1 shadow-[0_4px_0_rgba(0,0,0,0.2)] font-bold border-b border-gray-200"
              style={{ color: theme.accentColor, fontSize: 12 }}
              whileHover={{ scale: 1.05 }}
            >
              <Icon3D name="play" className="w-4 h-4" /> Mulai Petualangan
            </motion.button>
            <motion.div
              className="flex items-center gap-1 bg-white/25 rounded-full px-2.5 py-1 w-fit border border-white/20 shadow-inner font-bold"
              style={{ fontSize: 11 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <Icon3D name="star" className="w-3 h-3" /> +150 XP hadiah
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressRingRow() {
  const { user, projectSteps, classLeaderboard, student, completedNodes } =
    useStore();
  const xpProgress = Math.min(100, Math.round(((user.xp % 350) / 350) * 100));
  const myQuizzes = classLeaderboard.filter(
    (e) => e.nickname === student?.nickname || e.name === student?.fullName,
  ).length;
  const projDone = projectSteps.filter((s) => s.done).length;
  const projTotal = projectSteps.length || 1;

  // Mission Progress calculated from PetaPerjalanan (15 nodes total)
  const missionProgress = Math.min(
    100,
    Math.round((completedNodes.length / 15) * 100),
  );

  const stats = [
    {
      label: "Progress Misi",
      value: missionProgress,
      suffix: "%",
      color: "#065f46",
      bg: "#dcfce7",
      icon: "seedling",
      shadow: "#86efac",
    },
    {
      label: "Kuis Selesai",
      value: myQuizzes,
      suffix: "x",
      color: "#92400e",
      bg: "#fef3c7",
      icon: "check",
      shadow: "#fcd34d",
    },
    {
      label: "Progres XP",
      value: xpProgress,
      suffix: "%",
      color: "#5b21b6",
      bg: "#ede9fe",
      icon: "rocket",
      shadow: "#c4b5fd",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="btn-3d rounded-2xl p-3 text-center border bg-white border-slate-100"
          style={{ boxShadow: `0 6px 0 ${s.shadow}` }}
          whileHover={{ scale: 1.05 }}
          animate={{ y: [0, -3, 0] }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="flex justify-center"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
          >
            <Icon3D name={s.icon} className="w-6 h-6" />
          </motion.div>
          <div
            className="mt-2"
            style={{ color: s.color, fontWeight: 800, fontSize: 18 }}
          >
            {s.value}
            {s.suffix}
          </div>
          <div style={{ color: "#64748b", fontSize: 10, fontWeight: 700 }}>
            {s.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function FeatureList() {
  const { setTab } = useStore();
  const items: {
    tab: TabId;
    t: string;
    d: string;
    icon: string;
    bg: string;
    btnGradient: string;
  }[] = [
    {
      tab: "maskot",
      t: "Kenalan Maskot 3D",
      d: "Petualangan seru bersama Sowie, Pila, & Piko!",
      icon: "owl",
      bg: "bg-emerald-50 shadow-[0_6px_0_#6ee7b7]",
      btnGradient: "linear-gradient(135deg,#10b981,#059669)",
    },
    {
      tab: "asesmen",
      t: "Soal",
      d: "Asesmen karakter peduli lingkungan (20 soal)",
      icon: "clipboard",
      bg: "bg-sky-50 shadow-[0_6px_0_#bae6fd]",
      btnGradient: "linear-gradient(135deg,#38bdf8,#06b6d4)",
    },
    {
      tab: "diskusi",
      t: "Diskusi Kelas V",
      d: "Forum tanya & berbagi ide bersama teman",
      icon: "message",
      bg: "bg-teal-50 shadow-[0_6px_0_#99f6e4]",
      btnGradient: "linear-gradient(135deg,#2dd4bf,#059669)",
    },
    {
      tab: "aktivitas",
      t: "Riwayat",
      d: "Pantau riwayat aktivitas hari ini",
      icon: "chart_with_upwards_trend",
      bg: "bg-amber-50 shadow-[0_6px_0_#fde68a]",
      btnGradient: "linear-gradient(135deg,#fbbf24,#d97706)",
    },
    {
      tab: "kelompok",
      t: "Kelompok",
      d: "Daftar kelompok dan acak kelompok",
      icon: "users",
      bg: "bg-indigo-50 shadow-[0_6px_0_#c7d2fe]",
      btnGradient: "linear-gradient(135deg,#818cf8,#4f46e5)",
    },
    {
      tab: "siswa",
      t: "Daftar Siswa",
      d: "Daftar seluruh siswa dan profil mereka",
      icon: "users",
      bg: "bg-cyan-50 shadow-[0_6px_0_#a5f3fc]",
      btnGradient: "linear-gradient(135deg,#22d3ee,#3b82f6)",
    },
    {
      tab: "profil",
      t: "Profil Saya",
      d: "Kelola profil dan pengaturan kamu",
      icon: "bust_in_silhouette",
      bg: "bg-indigo-50 shadow-[0_6px_0_#c7d2fe]",
      btnGradient: "linear-gradient(135deg,#818cf8,#6366f1)",
    },
  ];
  return (
    <div className="space-y-3">
      <div className="text-emerald-900 px-1 font-black flex items-center gap-1.5 text-sm">
        <Icon3D name="clipboard" className="w-4 h-4 filter brightness-95" />{" "}
        Fitur Pembelajaran WEBSWAP
      </div>
      {items.map((c, i) => (
        <motion.button
          key={c.t}
          onClick={() => setTab(c.tab)}
          className={`btn-3d ${c.bg} w-full rounded-2xl p-4 flex items-center gap-3 text-left border border-white`}
          whileHover={{ scale: 1.05 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.07, type: "spring", stiffness: 300 }}
        >
          <motion.div
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.3,
            }}
          >
            <Icon3D name={c.icon} className="w-10 h-10" />
          </motion.div>
          <div className="flex-1">
            <div
              className="text-emerald-900"
              style={{ fontSize: 14, fontWeight: 700 }}
            >
              {c.t}
            </div>
            <div
              className="text-emerald-800/80 font-medium"
              style={{ fontSize: 11 }}
            >
              {c.d}
            </div>
          </div>
          <div
            className="text-white w-9 h-9 rounded-xl grid place-items-center shadow-[0_4px_0_rgba(0,0,0,0.15)] bg-emerald-500"
            style={{ background: c.btnGradient }}
          >
            <ChevronRight size={16} />
          </div>
        </motion.button>
      ))}
    </div>
  );
}
