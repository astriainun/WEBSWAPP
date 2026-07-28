import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, Gift } from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";
import { useStore } from "../../store";

export function RewardPage() {
  const { theme } = useNavTheme();
  const { user, pushToast } = useStore();
  const [activeTab, setActiveTab] = useState<"sertifikat" | "penukaran">("sertifikat");
  
  // Example calculation: Every 1500 XP = 100%
  const progressPercent = Math.min(100, Math.round((user.xp / 1500) * 100));

  const handleTukar = (itemIndex: number) => {
    pushToast("Permintaan penukaran hadiah sedang diproses. Silakan lapor ke guru!", "success");
  };

  return (
    <div className="space-y-6">
      {/* Header Tabs */}
      <div 
        className="flex gap-2 p-2 rounded-3xl bg-white border max-w-fit"
        style={{ borderColor: theme.cardBorder }}
      >
        <button
          onClick={() => setActiveTab("sertifikat")}
          className={`flex-1 flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
            activeTab === "sertifikat" ? "text-white shadow-sm" : "hover:bg-slate-50"
          }`}
          style={{
            background: activeTab === "sertifikat" ? theme.accentGradient : "transparent",
            color: activeTab === "sertifikat" ? "white" : theme.bodyColor
          }}
        >
          <Award size={20} />
          Sertifikat Penghargaan
        </button>
        <button
          onClick={() => setActiveTab("penukaran")}
          className={`flex-1 flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${
            activeTab === "penukaran" ? "text-white shadow-sm" : "hover:bg-slate-50"
          }`}
          style={{
            background: activeTab === "penukaran" ? theme.accentGradient : "transparent",
            color: activeTab === "penukaran" ? "white" : theme.bodyColor
          }}
        >
          <Gift size={20} />
          Penukaran Reward
        </button>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          {activeTab === "sertifikat" ? (
            <div 
              className="bg-white rounded-[32px] p-8 border-[3px]"
              style={{ borderColor: theme.cardBorder }}
            >
              <h3 className="text-2xl font-black mb-4" style={{ color: theme.headingColor }}>
                🏅 Sertifikat Penghargaan
              </h3>
              <p className="text-sm mb-8 leading-relaxed" style={{ color: theme.bodyColor }}>
                Kumpulkan poin dan selesaikan semua modul untuk mendapatkan sertifikat penghargaan dari WEBSWAP. 
              </p>
              
              {/* Dummy Certificate Card */}
              <div className="p-8 border-4 border-dashed rounded-[32px] flex flex-col items-center justify-center text-center max-w-2xl mx-auto" style={{ borderColor: theme.accentColor + "44", background: theme.accentColor + "10" }}>
                <Award size={64} style={{ color: theme.accentColor }} className="mb-4" />
                <h4 className="text-xl font-bold mb-2" style={{ color: theme.headingColor }}>Sertifikat Pahlawan Lingkungan</h4>
                <p className="text-sm opacity-80" style={{ color: theme.bodyColor }}>Selesaikan 100% Peta Perjalanan (1500 XP) untuk membuka sertifikat ini.</p>
                <div className="mt-6 w-full max-w-md h-4 rounded-full bg-black/5 overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ background: theme.accentGradient, width: `${progressPercent}%` }}></div>
                </div>
                <p className="mt-2 text-xs font-bold" style={{ color: theme.accentColor }}>Progres: {progressPercent}% ({user.xp} / 1500 XP)</p>
                
                {progressPercent >= 100 && (
                  <button className="mt-6 px-6 py-2 rounded-xl text-white font-bold text-sm shadow-md transition-transform hover:scale-105 active:scale-95" style={{ background: theme.accentGradient }}>
                    Unduh Sertifikat
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div 
              className="bg-white rounded-[32px] p-8 border-[3px]"
              style={{ borderColor: theme.cardBorder }}
            >
              <h3 className="text-2xl font-black mb-4" style={{ color: theme.headingColor }}>
                🎁 Penukaran Reward
              </h3>
              <p className="text-sm mb-8 leading-relaxed" style={{ color: theme.bodyColor }}>
                Tukarkan XP dan Bintang yang kamu kumpulkan dengan berbagai macam hadiah menarik!
              </p>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((item) => (
                  <div key={item} className="border-2 rounded-[24px] p-6 text-center" style={{ borderColor: theme.cardBorder, background: theme.cardBg }}>
                    <div className="w-16 h-16 mx-auto bg-slate-100 rounded-full flex items-center justify-center mb-4 text-3xl">
                      {item === 1 ? '✏️' : item === 2 ? '📓' : item === 3 ? '🖊️' : '🧼'}
                    </div>
                    <h4 className="font-bold mb-2" style={{ color: theme.headingColor }}>
                      {item === 1 ? 'Pensil Hijau' : item === 2 ? 'Buku Catatan Daur Ulang' : item === 3 ? 'Ballpoint Hijau' : 'Penghapus Hijau'}
                    </h4>
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-4" style={{ background: theme.accentColor + "22", color: theme.accentColor }}>
                      {item === 4 ? 750 : item * 500} XP
                    </span>
                    <button 
                      className={`w-full py-2 rounded-xl text-white font-bold text-sm transition-transform ${user.xp >= (item === 4 ? 750 : item * 500) ? "hover:scale-105 active:scale-95 shadow-md" : "opacity-50 cursor-not-allowed"}`}
                      style={{ background: theme.accentGradient }}
                      disabled={user.xp < (item === 4 ? 750 : item * 500)}
                      onClick={() => handleTukar(item)}
                    >
                      {user.xp >= (item === 4 ? 750 : item * 500) ? 'Tukar' : 'XP Kurang'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
