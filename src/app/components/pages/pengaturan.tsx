import { motion } from "motion/react";
import {
  useNavTheme,
  NAV_THEMES,
  type NavThemeId,
} from "../../nav-theme-context";
import { useLang, type Lang } from "../../lang-context";
import { useStore } from "../../store";
import {
  Settings,
  Palette,
  Globe,
  Music,
  Cat,
  Trash2,
  Download,
  Moon,
  Leaf,
  Sun,
  Sparkles,
  Star,
  TreePine,
  Cloud,
  Heart,
  Zap,
  Radio,
  Droplets,
  Coffee,
  Flame,
  Snowflake,
  LogOut,
} from "lucide-react";

import { Icon3D } from "../icon3d";
import { localStorage } from "../../utils/storage";


const LANGS = [
  { code: "id", country: "id", name: "Bahasa Indonesia" },
  { code: "en", country: "gb", name: "English" },
  { code: "ar", country: "sa", name: "العربية" },
  { code: "fr", country: "fr", name: "Français" },
  { code: "es", country: "es", name: "Español" },
  { code: "ja", country: "jp", name: "日本語" },
  { code: "zh", country: "cn", name: "简体中文" },
  { code: "ko", country: "kr", name: "한국어" },
  { code: "de", country: "de", name: "Deutsch" },
  { code: "pt", country: "pt", name: "Português" },
  { code: "hi", country: "in", name: "हिन्दी" },
  { code: "ru", country: "ru", name: "Русский" },
  { code: "it", country: "it", name: "Italiano" },
  { code: "nl", country: "nl", name: "Nederlands" },
  { code: "tr", country: "tr", name: "Türkçe" },
  { code: "pl", country: "pl", name: "Polski" },
  { code: "vi", country: "vn", name: "Tiếng Việt" },
  { code: "th", country: "th", name: "ไทย" },
  { code: "el", country: "gr", name: "Ελληνικά" },
  { code: "sv", country: "se", name: "Svenska" },
  { code: "da", country: "dk", name: "Dansk" },
  { code: "fi", country: "fi", name: "Suomi" },
  { code: "cs", country: "cz", name: "Čeština" },
  { code: "hu", country: "hu", name: "Magyar" },
  { code: "ro", country: "ro", name: "Română" },
  { code: "bg", country: "bg", name: "Български" },
  { code: "uk", country: "ua", name: "Українська" },
  { code: "ms", country: "my", name: "Melayu" },
  { code: "tl", country: "ph", name: "Tagalog" },
  { code: "my", country: "mm", name: "မြန်မာ" },
  { code: "km", country: "kh", name: "ខ្មែរ" },
  { code: "lo", country: "la", name: "ລາວ" },
];

const renderThemeIcon = (id: string, color: string, className?: string) => {
  const iconProps = { className: className || "w-6 h-6", color };
  switch (id) {
    case "default":
      return <Moon {...iconProps} />;
    case "app":
      return <Leaf {...iconProps} />;
    case "light":
      return <Sun {...iconProps} />;
    case "softlilac":
      return <Sparkles {...iconProps} />;
    case "y2k":
      return <Star {...iconProps} />;
    case "ecogreen":
      return <TreePine {...iconProps} />;
    case "cyanblue":
      return <Cloud {...iconProps} />;
    case "frutiger":
      return <Globe {...iconProps} />;
    case "cutepink":
      return <Heart {...iconProps} />;
    case "neocity":
      return <Zap {...iconProps} />;
    case "genxclub":
      return <Radio {...iconProps} />;
    case "oceanbreeze":
      return <Droplets {...iconProps} />;
    case "matchalatte":
      return <Coffee {...iconProps} />;
    case "sunsetblossom":
      return <Flame {...iconProps} />;
    case "frozenice":
      return <Snowflake {...iconProps} />;
    default:
      return <Palette {...iconProps} />;
  }
};

function Cute3DFlag({
  country,
  isActive,
}: {
  country: string;
  isActive: boolean;
}) {
  return (
    <motion.div
      className="relative flex items-center justify-center shrink-0"
      animate={
        isActive
          ? {
              y: [-1, 1, -1],
              scale: 1.15,
            }
          : { y: 0, scale: 1 }
      }
      transition={{
        duration: 2.5,
        repeat: isActive ? Infinity : 0,
        ease: "easeInOut",
      }}
    >
      <div
        className={`relative w-[28px] h-[20px] rounded-[4px] overflow-hidden ${
          isActive
            ? "shadow-[0_4px_8px_-1px_rgba(0,0,0,0.3),0_2px_4px_-2px_rgba(0,0,0,0.2),0_0_0_1.5px_white]"
            : "shadow-[0_2px_4px_rgba(0,0,0,0.1),0_0_0_1px_rgba(255,255,255,0.7)]"
        }`}
        style={{
          transformStyle: "preserve-3d",
          perspective: "300px",
        }}
      >
        <motion.div
          className="w-full h-full relative"
          animate={
            isActive
              ? {
                  rotateY: [-12, 12, -12],
                  rotateX: [-4, 4, -4],
                  rotateZ: [-3, 3, -3],
                }
              : { rotateY: 0, rotateX: 0, rotateZ: 0 }
          }
          transition={{
            duration: 2,
            repeat: isActive ? Infinity : 0,
            ease: "easeInOut",
          }}
        >
          {/* Main Flag Image */}
          <img
            src={`https://flagcdn.com/w40/${country}.png`}
            alt="flag"
            className="w-full h-full object-cover"
          />

          {/* Inner 3D Glassy Highlights & Shadows (Imut Style) */}
          <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(0,0,0,0.2)_0%,transparent_30%,rgba(255,255,255,0.4)_50%,transparent_70%,rgba(0,0,0,0.15)_100%)] pointer-events-none mix-blend-overlay" />

          {/* Subtle wavy sheen */}
          {isActive && (
            <motion.div
              className="absolute inset-0 w-[50px] bg-gradient-to-r from-transparent via-white/60 to-transparent skew-x-[-20deg] mix-blend-overlay"
              animate={{ x: [-50, 50] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
                repeatType: "loop",
              }}
            />
          )}

          {/* Top highlight line for extra 3D pill look */}
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-white/30 via-white/90 to-white/30 mix-blend-overlay" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function Pengaturan() {
  const { theme, themeId, setThemeId } = useNavTheme();
  const { lang, setLang, t } = useLang();

  const {
    musicEnabled,
    setMusicEnabled,
    musicWidgetVisible,
    setMusicWidgetVisible,
    petEnabled,
    setPetEnabled,
    pushToast,
    resetStudent,
    student,
  } = useStore();

  const handleLogout = () => {
    pushToast("Sampai jumpa!", "info");
    localStorage.setItem("SHOW_AUTH_MODAL", "true");
    resetStudent();
  };

  const hasAccount =
    typeof window !== "undefined" &&
    !!localStorage.getItem("Profil Siswa WEBSWAP");

  const handleDeleteAccount = () => {
    if (window.confirm("Apakah kamu yakin ingin menghapus akun?")) {
      localStorage.removeItem("Profil Siswa WEBSWAP");
      window.location.reload();
    }
  };

  const handleInstallApp = () => {
    alert("Versi App sedang disiapkan! Cek kembali nanti ya.");
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* HEADER PAGE */}
      <div className="flex items-center gap-3 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-inner"
        >
          <Settings size={24} />
        </motion.div>
        <div>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">
            Pengaturan
          </h1>
          <p className="text-slate-500 font-semibold" style={{ fontSize: 13 }}>
            Ganti Bahasa, Tema, dan Preferensi Belajarmu disini!
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* TEMA & BAHASA SATU KESATUAN */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2.5 border-b pb-3 border-slate-100">
              <Icon3D name="settings" className="w-8 h-8 drop-shadow-sm" /> Tema
              & Bahasa
            </h2>

            {/* TEMA TAMPILAN */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Icon3D name="sparkles" className="w-5 h-5 drop-shadow-sm" />{" "}
                Tema Tampilan Navbar
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {[...NAV_THEMES]
                  .sort((a, b) => a.name.localeCompare(b.name))
                  .map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setThemeId(t.id as NavThemeId)}
                      className="flex flex-col items-center justify-center gap-1.5 px-1.5 py-3.5 rounded-2xl transition-all border-2 group"
                      style={{
                        background:
                          themeId === t.id
                            ? theme.dropdownSelectedBg
                            : "transparent",
                        borderColor:
                          themeId === t.id
                            ? theme.dropdownSelectedBorder
                            : "#f1f5f9",
                        color:
                          themeId === t.id
                            ? theme.dropdownSelectedColor
                            : theme.dropdownItemColor,
                      }}
                    >
                      <span
                        className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-slate-100 shadow-sm mb-1 transform transition-transform group-hover:scale-105"
                        style={{ boxShadow: `0 4px 12px ${t.headingColor}22` }}
                      >
                        {renderThemeIcon(
                          t.id,
                          t.headingColor,
                          "w-6 h-6 drop-shadow-sm",
                        )}
                      </span>
                      <span className="font-extrabold text-xs text-center leading-tight">
                        {t.name}
                      </span>
                    </button>
                  ))}
              </div>
            </div>

            {/* BAHASA */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Icon3D name="earth" className="w-5 h-5 drop-shadow-sm" />{" "}
                Dukungan Bahasa
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-[220px] overflow-y-auto pr-1">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLang(l.code as Lang)}
                    className="flex items-center gap-2 px-3 py-2.5 text-left transition-all rounded-2xl border-2"
                    style={{
                      background:
                        lang === l.code
                          ? theme.dropdownSelectedBg
                          : "transparent",
                      borderColor:
                        lang === l.code
                          ? theme.dropdownSelectedBorder
                          : "#f1f5f9",
                      color:
                        lang === l.code
                          ? theme.dropdownSelectedColor
                          : "#475569",
                      fontSize: 12,
                    }}
                  >
                    <Cute3DFlag
                      country={l.country}
                      isActive={lang === l.code}
                    />
                    <span className="font-extrabold truncate">{l.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PREFERENSI & SISTEM */}
        <div className="space-y-6">
          {/* PREFERENSI */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Icon3D name="book" className="w-6 h-6 drop-shadow-sm" />{" "}
              Preferensi Belajar
            </h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Music size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-800">
                      {lang === "en" ? "Background Music" : "Musik Latar"}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {lang === "en"
                        ? "Play music while studying"
                        : "Mainkan musik saat belajar"}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setMusicEnabled(!musicEnabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${musicEnabled ? "bg-indigo-500" : "bg-slate-300"}`}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    animate={{ x: musicEnabled ? 24 : 0 }}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Music size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-800">
                      {lang === "en" ? "3D Music Widget" : "Widget Musik 3D"}
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      {lang === "en"
                        ? "Show mini vinyl player"
                        : "Tampilkan mini player vinyl"}
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setMusicWidgetVisible(!musicWidgetVisible)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${musicWidgetVisible ? "bg-emerald-500" : "bg-slate-300"}`}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    animate={{ x: musicWidgetVisible ? 24 : 0 }}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
                    <Cat size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-800">
                      Pet Belajar
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Tampilkan teman belajar
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setPetEnabled(!petEnabled)}
                  className={`relative w-12 h-6 rounded-full transition-colors ${petEnabled ? "bg-rose-500" : "bg-slate-300"}`}
                >
                  <motion.div
                    className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    animate={{ x: petEnabled ? 24 : 0 }}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* SISTEM */}
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
              <Icon3D name="rocket" className="w-6 h-6 drop-shadow-sm" /> Sistem
              & Akun
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleLogout}
                disabled={!student}
                className={`col-span-2 flex items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${student ? "bg-rose-50 border-rose-100 hover:border-rose-300 hover:bg-rose-100 text-rose-600" : "bg-slate-50 border-slate-100 text-slate-400 opacity-50 cursor-not-allowed"}`}
              >
                <LogOut size={24} />
                <span className="font-bold text-sm">Keluar akun</span>
              </button>

              <button
                onClick={handleInstallApp}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 hover:bg-slate-100 transition-all"
              >
                <Download
                  size={24}
                  className="text-emerald-600 animate-bounce"
                />
                <span className="font-bold text-sm text-slate-700">
                  Instal App
                </span>
              </button>

              <button
                onClick={handleDeleteAccount}
                disabled={!hasAccount}
                className={`flex flex-col items-center justify-center gap-2 p-4 rounded-2xl border transition-all ${hasAccount ? "bg-red-50 border-red-100 hover:border-red-300 hover:bg-red-100 text-red-600" : "bg-slate-50 border-slate-100 text-slate-400 opacity-50 cursor-not-allowed"}`}
              >
                <Trash2 size={24} />
                <span className="font-bold text-sm">Hapus Akun</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
