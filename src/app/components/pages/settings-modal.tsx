import { motion } from "motion/react";
import {
  Settings,
  X,
  Palette,
  Trash2,
  Download,
  Music,
  Cat,
  FileText,
  Moon,
  Leaf,
  Sun,
  Sparkles,
  Star,
  TreePine,
  Cloud,
  Globe,
  Heart,
  Zap,
  Radio,
  Droplets,
  Coffee,
  Flame,
  Snowflake,
} from "lucide-react";
import {
  useNavTheme,
  NAV_THEMES,
  type NavThemeId,
} from "../../nav-theme-context";
import { useLang } from "../../lang-context";
import { useStore } from "../../store";
import { Icon3D } from "../icon3d";
import { localStorage } from "../../utils/storage";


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

export function SettingsModal({ onClose }: { onClose: () => void }) {
  const { theme, themeId, setThemeId } = useNavTheme();
  const { lang, t } = useLang();
  // Let's use getStoredStudent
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

  const StoreData = useStore();
  const musicEnabled = StoreData.musicEnabled;
  const setMusicEnabled = StoreData.setMusicEnabled;
  const musicWidgetVisible = StoreData.musicWidgetVisible;
  const setMusicWidgetVisible = StoreData.setMusicWidgetVisible;
  const petEnabled = StoreData.petEnabled;
  const setPetEnabled = StoreData.setPetEnabled;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center px-4"
      style={{ backdropFilter: "blur(12px)", background: "rgba(15,23,42,0.6)" }}
    >
      <motion.div
        initial={{ y: 40, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 20, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl border-4"
        style={{ borderColor: theme.heroBtnBorder }}
      >
        <div className="p-6 pb-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 text-slate-700">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                Pengaturan
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
          {/* TEMA */}
          <div>
            <div className="flex items-center gap-2 mb-3 text-slate-700 font-bold">
              <Palette size={18} /> Tema Tampilan
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[...NAV_THEMES]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setThemeId(t.id as NavThemeId)}
                    className="flex flex-col items-center justify-center gap-1 px-1.5 py-3 rounded-2xl transition-all border-2 group"
                    style={{
                      background:
                        themeId === t.id
                          ? theme.dropdownSelectedBg
                          : "transparent",
                      borderColor:
                        themeId === t.id
                          ? theme.dropdownSelectedBorder
                          : "transparent",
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
                    <span className="font-bold text-xs text-center leading-tight mt-1">
                      {t.name}
                    </span>
                  </button>
                ))}
            </div>
          </div>

          {/* GAMEPLAY / FITUR */}
          <div>
            <div className="flex items-center gap-2 mb-3 text-slate-700 font-bold">
              <Settings size={18} /> Preferensi
            </div>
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

          {/* APLIKASI & AKUN */}
          <div>
            <div className="flex items-center gap-2 mb-3 text-slate-700 font-bold">
              <Download size={18} /> Sistem
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleInstallApp}
                className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-300 hover:bg-slate-100 transition-all"
              >
                <Download size={24} className="text-emerald-600" />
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
      </motion.div>
    </motion.div>
  );
}
