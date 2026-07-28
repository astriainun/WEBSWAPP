import { useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { TabId, useStore } from "../store";
import { playSFX } from "../utils/sfx";
import { useNavTheme } from "../nav-theme-context";
import { NotificationBell } from "./notification-bell";
import { ProfilCard } from "./profil-card";
import { AvatarImage, getAvatarBgClass } from "./avatar-utils";
import { Icon3D } from "./icon3d";
import daunWebswapImg from "../../imports/Daun_Webswap.webp";
import { ZonaBermain, ZonaBermainCarouselMobile } from "./pages/zona-bermain";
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
import { RiwayatAktivitas } from "./pages/riwayat-aktivitas";
import { KelompokBelajar } from "./pages/kelompok-belajar";
import { AdministrasiGuru } from "./pages/administrasi-guru";

import { GaleriKarya } from "./pages/galeri-karya";
import { Pengaturan } from "./pages/pengaturan";
import { RewardPage } from "./pages/reward-page";
import { ModulAjarGuru } from "./pages/modul-ajar-guru";

const FLOATING = ["", "", "", "", "", "", "", "", "", ""];

const TABS_BASE: {
  id: TabId;
  label: string;
  icon: string;
  gradient: string;
}[] = [
  {
    id: "beranda",
    label: "Beranda",
    icon: "seedling",
    gradient: "linear-gradient(to bottom,#34d399,#059669)",
  },
  {
    id: "zona",
    label: "Aktivitas",
    icon: "recycle",
    gradient: "linear-gradient(to bottom,#a3e635,#16a34a)",
  },
  {
    id: "galeri",
    label: "Galeri Karya",
    icon: "clover",
    gradient: "linear-gradient(to bottom,#fb7185,#ec4899)",
  },
  {
    id: "pojok",
    label: "Karakter Peduli Lingkungan",
    icon: "book",
    gradient: "linear-gradient(to bottom,#34d399,#059669)",
  },
  {
    id: "asesmen",
    label: "Soal",
    icon: "clipboard",
    gradient: "linear-gradient(to bottom,#38bdf8,#06b6d4)",
  },
  {
    id: "diskusi",
    label: "Diskusi",
    icon: "message",
    gradient: "linear-gradient(to bottom,#2dd4bf,#059669)",
  },
  {
    id: "aktivitas",
    label: "Riwayat",
    icon: "chart_with_upwards_trend",
    gradient: "linear-gradient(to bottom,#f59e0b,#d97706)",
  },
  {
    id: "kelompok",
    label: "Kelompok",
    icon: "users",
    gradient: "linear-gradient(to bottom,#818cf8,#4f46e5)",
  },
  {
    id: "skor",
    label: "Papan Skor",
    icon: "trophy",
    gradient: "linear-gradient(to bottom,#fb7185,#ec4899)",
  },
  {
    id: "reward",
    label: "Reward",
    icon: "gift",
    gradient: "linear-gradient(to bottom,#fcd34d,#fbbf24)",
  },
  {
    id: "siswa",
    label: "Daftar Siswa",
    icon: "users",
    gradient: "linear-gradient(to bottom,#22d3ee,#3b82f6)",
  },
  {
    id: "profil",
    label: "Profil Saya",
    icon: "herb",
    gradient: "linear-gradient(to bottom,#34d399,#16a34a)",
  },
  {
    id: "pengaturan",
    label: "Pengaturan",
    icon: "settings",
    gradient: "linear-gradient(to bottom,#94a3b8,#475569)",
  },
];

export function WebswapDesktop({ initialTab }: { initialTab?: TabId }) {
  return <WebswapDesktopInner initialTab={initialTab} />;
}

function WebswapDesktopInner({ initialTab }: { initialTab?: TabId }) {
  const {
    tab,
    setTab,
    user,
    pushToast,
    student,
    markNodeCompleted,
    unreadDiscussionsCount,
    completedNodes,
  } = useStore();
  const { theme } = useNavTheme();
  const greetName = student?.nickname || user.name;

  // Mission Progress calculated from PetaPerjalanan (15 nodes total)
  const missionProgress = Math.min(
    100,
    Math.round((completedNodes.length / 15) * 100),
  );

  useEffect(() => {
    if (initialTab) setTab(initialTab);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const tabs = useMemo(() => {
    if (student?.kelas === "Guru") {
      return [
        {
          id: "asesmen" as TabId,
          label: "Hasil Soal Siswa",
          icon: "clipboard",
          gradient: "linear-gradient(to bottom,#38bdf8,#06b6d4)",
        },
        {
          id: "galeri" as TabId,
          label: "Galeri Karya",
          icon: "clover",
          gradient: "linear-gradient(to bottom,#fb7185,#ec4899)",
        },
        {
          id: "zona" as TabId,
          label: "Hasil Aktivitas",
          icon: "recycle",
          gradient: "linear-gradient(to bottom,#a3e635,#16a34a)",
        },
        {
          id: "diskusi" as TabId,
          label: "Diskusi",
          icon: "message",
          gradient: "linear-gradient(to bottom,#2dd4bf,#059669)",
        },
        {
          id: "aktivitas" as TabId,
          label: "Riwayat",
          icon: "chart_with_upwards_trend",
          gradient: "linear-gradient(to bottom,#f59e0b,#d97706)",
        },
        {
          id: "kelompok" as TabId,
          label: "Kelompok",
          icon: "users",
          gradient: "linear-gradient(to bottom,#818cf8,#4f46e5)",
        },
        {
          id: "skor" as TabId,
          label: "Papan Skor",
          icon: "trophy",
          gradient: "linear-gradient(to bottom,#fb7185,#ec4899)",
        },
        {
          id: "reward" as TabId,
          label: "Reward",
          icon: "gift",
          gradient: "linear-gradient(to bottom,#fcd34d,#fbbf24)",
        },
        {
          id: "administrasi" as TabId,
          label: "Rekap Nilai",
          icon: "clipboard",
          gradient: "linear-gradient(to bottom,#8b5cf6,#6d28d9)",
        },
        {
          id: "rapor" as TabId,
          label: "Rapor Siswa",
          icon: "book",
          gradient: "linear-gradient(to bottom,#34d399,#059669)",
        },
        {
          id: "profil" as TabId,
          label: "Profil Saya",
          icon: "herb",
          gradient: "linear-gradient(to bottom,#34d399,#16a34a)",
        },
        {
          id: "pengaturan" as TabId,
          label: "Pengaturan",
          icon: "settings",
          gradient: "linear-gradient(to bottom,#94a3b8,#475569)",
        },
      ];
    }
    return TABS_BASE;
  }, [student?.kelas]);

  return (
    <div className="w-full min-h-screen relative bg-transparent">
      {/* Floating emoji particles */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        style={{ zIndex: 1 }}
      >
        {FLOATING.map((emoji, i) => (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 9.7 + 5) % 100}%`,
              top: `${(i * 13.3 + 5) % 90}%`,
              fontSize: 16 + (i % 3) * 6,
              opacity: 0.13,
              userSelect: "none",
            }}
            animate={{
              y: [0, -18, 0, 10, 0],
              x: [0, 6, -5, 3, 0],
              rotate: [0, 10, -8, 4, 0],
              opacity: [0.13, 0.22, 0.13],
            }}
            transition={{
              duration: 6 + i * 0.7,
              repeat: Infinity,
              delay: i * 0.4,
              ease: "easeInOut",
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Header */}
      <header
        className="max-w-[1440px] mx-auto px-10 pt-6 pb-4 flex items-center justify-between relative"
        style={{ zIndex: 9950 }}
      >
        <motion.button
          onClick={() => {
            setTab("beranda");
            playSFX("click");
          }}
          className="flex items-center gap-3"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          <motion.div
            className="w-12 h-12 rounded-full grid place-items-center shadow-lg border border-white/20"
            style={{
              background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
              filter: theme.logoGlow,
            }}
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src={daunWebswapImg}
              alt="WEBSWAP"
              className="w-8 h-8 object-contain"
            />
          </motion.div>
          <div className="text-left">
            <div
              className="tracking-tight"
              style={{
                fontWeight: 800,
                fontSize: 26,
                color: theme.headingColor,
              }}
            >
              WEB
              <span
                className="!text-transparent bg-clip-text"
                style={{
                  background: theme.accentGradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                SWAP
              </span>
            </div>
          </div>
        </motion.button>

        {/* Tab Bar */}
        <nav
          className="flex items-center gap-2 backdrop-blur-md rounded-3xl p-2 overflow-x-auto max-w-[820px] border-[3px] shadow-sm custom-scrollbar"
          style={{
            background: "rgba(255,255,255,0.85)",
            borderColor: theme.cardBorder,
          }}
        >
          {tabs.map((t) => {
            const isActive = tab === t.id;
            return (
              <motion.button
                key={t.id}
                onClick={() => {
                  setTab(t.id);
                  playSFX("pop");
                }}
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ y: 1, scale: 0.94 }}
                animate={isActive ? { scale: [1, 1.08, 1] } : {}}
                transition={
                  isActive
                    ? { duration: 0.3 }
                    : { type: "spring", stiffness: 400 }
                }
                className={`relative px-3 py-2.5 rounded-2xl flex items-center gap-2 whitespace-nowrap transition-colors ${isActive ? "text-white" : "hover:bg-black/5"}`}
                style={{
                  fontSize: 13,
                  fontWeight: isActive ? 800 : 700,
                  color: isActive ? "#fff" : theme.mutedColor,
                  background: isActive ? theme.accentGradient : "transparent",
                  boxShadow: isActive
                    ? `0 6px 15px ${theme.mascotGlow.match(/rgba\([^)]+\)/)?.[0] || "rgba(0,0,0,0.15)"}`
                    : undefined,
                  border: isActive
                    ? `2px solid ${theme.cardBorder}`
                    : "2px solid transparent",
                }}
              >
                <motion.span
                  animate={isActive ? { rotate: [0, -12, 12, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <Icon3D name={t.icon} className="w-5 h-5 drop-shadow-sm" />
                </motion.span>
                <span>{t.label}</span>
                {t.id === "diskusi" && unreadDiscussionsCount > 0 && (
                  <span
                    className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] rounded-full bg-rose-500 text-white flex items-center justify-center font-black animate-bounce shadow-md border-[1.5px] border-white z-20 text-[8px] leading-none"
                    style={{ boxShadow: "0 2px 4px rgba(244,63,94,0.3)" }}
                  >
                    {unreadDiscussionsCount > 99
                      ? "99+"
                      : unreadDiscussionsCount}
                  </span>
                )}
              </motion.button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <NotificationBell size="md" />
          <motion.button
            onClick={() => {
              setTab("profil");
              playSFX("click");
            }}
            className="btn-3d flex items-center gap-3 bg-white pl-2 pr-4 py-1.5 rounded-2xl shadow-[0_4px_0_0_#d1fae5] border border-emerald-100"
            whileHover={{ scale: 1.04, y: -2 }}
          >
            <motion.div
              className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${getAvatarBgClass(user.avatarBg)} grid place-items-center p-1.5 relative overflow-hidden`}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-repeat" />
              <AvatarImage
                avatar={user.avatar}
                className="w-full h-full relative z-10 filter drop-shadow-sm"
              />
            </motion.div>
            <div className="text-left max-w-[180px]">
              <div
                className="text-emerald-900 truncate"
                style={{ fontSize: 13, fontWeight: 700 }}
              >
                Halo, {greetName}!
              </div>
              <div className="text-emerald-600/70" style={{ fontSize: 11 }}>
                {student ? `Kelas ${student.kelas} · ` : ""}
                {user.xp.toLocaleString()} XP
              </div>
            </div>
          </motion.button>
        </div>
      </header>

      {/* Tab-Specific Hero / Welcome banner */}
      {tab === "beranda" && (
        <section
          className="max-w-[1440px] mx-auto px-10 mt-2 relative"
          style={{ zIndex: 10 }}
        >
          <div
            className="rounded-3xl p-6 flex items-center justify-between text-white overflow-hidden relative border-b-4"
            style={{
              background: theme.accentGradient,
              borderColor: theme.cardBorder,
              boxShadow: `0 8px 0 ${theme.mascotGlow.match(/rgba\([^)]+\)/)?.[0] || "rgba(0,0,0,0.1)"}`,
            }}
          >
            <div className="relative z-10">
              <motion.div
                className="flex items-center gap-2 bg-white/20 border-b-2 border-white/20 rounded-full px-3 py-1 w-fit mb-3 shadow-[0_2px_0_rgba(0,0,0,0.1)]"
                style={{ fontSize: 12 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Icon3D name="sparkles" className="w-4 h-4" /> Misi Hari Ini
              </motion.div>
              <div style={{ fontSize: 28, fontWeight: 700 }}>
                Halo, {greetName}!{" "}
              </div>
              <div className="text-white/90 mt-1" style={{ fontSize: 14 }}>
                {student ? `Selamat datang kembali, ${student.nickname}! ` : ""}
                Selesaikan 3 misi pemilahan sampah & dapatkan lencana baru!
              </div>
              <div className="mt-4 flex items-center gap-3">
                <motion.button
                  onClick={() => setTab("zona")}
                  className="btn-3d bg-white rounded-2xl px-5 py-2.5 flex items-center gap-2 shadow-[0_4px_0_rgba(0,0,0,0.2)] font-bold border-b border-gray-200"
                  style={{ color: theme.accentColor }}
                  whileHover={{ scale: 1.08 }}
                >
                  <Icon3D name="play" className="w-5 h-5" /> Mulai Petualangan
                </motion.button>
                <motion.div
                  className="flex items-center gap-2 text-white/90 font-bold bg-white/10 px-3 py-1.5 rounded-xl border border-white/10"
                  style={{ fontSize: 13 }}
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Icon3D name="star" className="w-5 h-5" /> +150 XP hadiah
                </motion.div>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-4">
              <motion.div
                className="w-48 h-48"
                animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <AvatarImage
                  avatar={student?.avatar || user.avatar}
                  className="w-48 h-48 drop-shadow-[0_10px_20px_rgba(0,0,0,0.3)]"
                />
              </motion.div>
              <div className="bg-black/10 rounded-2xl px-4 py-3 border border-white/20 shadow-[0_4px_0_rgba(0,0,0,0.1)] backdrop-blur">
                <div style={{ fontSize: 11, fontWeight: "bold" }}>
                  Progress Misi
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-40 h-3 bg-black/20 rounded-full overflow-hidden shadow-inner flex items-center">
                    <motion.div
                      className="h-full bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full shadow-[0_0_10px_rgba(253,224,71,0.5)]"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${missionProgress}%`,
                      }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                  <span style={{ fontSize: 12, fontWeight: "bold" }}>
                    {missionProgress}%
                  </span>
                </div>
              </div>
            </div>

            <motion.div
              className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-white/10"
              animate={{ scale: [1, 1.12, 1], rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <div className="absolute right-32 top-4 w-20 h-20 rounded-full bg-white/10" />
          </div>
        </section>
      )}

      {/* Main grid */}
      <main
        className="max-w-[1440px] mx-auto px-10 mt-8 grid grid-cols-12 gap-6 pb-16 relative theme-adaptive"
        style={{ zIndex: 10 }}
      >
        <section className="col-span-12">
          {tab === "maskot" && <PengenalanMaskot />}
          {tab === "galeri" && <GaleriKarya />}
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
          {tab === "asesmen" &&
            (student?.kelas === "Guru" ? <AdministrasiGuru /> : <Asesmen />)}
          {tab === "pojok" && <PojokPintar />}
          {tab === "diskusi" && <Diskusi />}
          {tab === "skor" && <PapanSkor />}
          {tab === "siswa" && <DaftarSiswa />}
          {tab === "rapor" && <DaftarSiswa />}
          {tab === "profil" && <ProfilSaya />}
          {tab === "reward" && <RewardPage />}
          {tab === "pengaturan" && <Pengaturan />}
          {tab === "beranda" && (
            <div className="space-y-6">
              <PetaPerjalanan
                onSelectNode={(nodeId) => {
                  markNodeCompleted(nodeId);
                }}
              />
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer
        className="max-w-[1440px] mx-auto px-10 py-6 border-t-2 items-center flex justify-between relative mt-10"
        style={{
          zIndex: 10,
          borderColor: theme.footerBorder,
          backgroundColor: theme.cardBg,
        }}
      >
        <div
          className="font-bold"
          style={{ fontSize: 12, color: theme.footerTextColor }}
        >
          © 2026 WEBSWAP — Belajar pilah sampah jadi seru!
        </div>
      </footer>
    </div>
  );
}
