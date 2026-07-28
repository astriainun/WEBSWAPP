import { useNavigate } from "react-router";
import { ArrowRight, Info, Trophy, ChevronLeft } from "lucide-react";
import { useGameStore } from "../store/gameStore";
import { useEffect } from "react";
import { useNavTheme } from "../../nav-theme-context";

export default function EcoSortLanding() {
  const navigate = useNavigate();
  const resetGame = useGameStore((s) => s.resetGame);
  const { theme } = useNavTheme();

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center font-bold" style={{ backgroundColor: theme.pageBg, color: theme.headingColor }}>
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-md transition-transform hover:scale-105"
        style={{ backgroundColor: theme.btnBg, color: theme.btnColor }}
      >
        <ChevronLeft size={20} />
      </button>

      <div className="max-w-md w-full rounded-3xl p-8 shadow-2xl space-y-6" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, borderWidth: 1 }}>
        <h1 className="text-4xl lg:text-5xl font-black mb-2" style={{ color: theme.accentColor }}>
          Eco Sort
        </h1>
        <p className="text-lg opacity-80" style={{ color: theme.bodyColor }}>
          Cozy Waste Sorting Game
        </p>

        <div className="flex gap-4 items-center justify-center py-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full shadow-md border-4 flex items-center justify-center text-3xl">
              🍌
            </div>
            <span className="text-xs" style={{ color: theme.mutedColor }}>Organik</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full shadow-md border-4 flex items-center justify-center text-3xl">
              🧴
            </div>
            <span className="text-xs" style={{ color: theme.mutedColor }}>Anorganik</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full shadow-md border-4 flex items-center justify-center text-3xl">
              🔋
            </div>
            <span className="text-xs" style={{ color: theme.mutedColor }}>B3</span>
          </div>
        </div>

        <button
          onClick={() => navigate("/ecosort/play")}
          className="w-full py-4 rounded-2xl text-xl font-black shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
          style={{ background: theme.ctaGradient, color: "#fff", boxShadow: theme.ctaShadow }}
        >
          Mulai Main <ArrowRight />
        </button>

        <div className="flex justify-between gap-4 pt-4">
          <button
            onClick={() => navigate("/ecosort/panduan")}
            className="flex-1 py-3 rounded-xl transition-all flex items-center justify-center gap-2 hover:opacity-80"
            style={{ backgroundColor: theme.chipBg, color: theme.chipColor, borderColor: theme.chipBorder, borderWidth: 1 }}
          >
            <Info size={18} /> Panduan
          </button>
          <button
            onClick={() => navigate("/ecosort/skor")}
            className="flex-1 py-3 rounded-xl transition-all flex items-center justify-center gap-2 hover:opacity-80"
            style={{ backgroundColor: theme.chipBg, color: theme.chipColor, borderColor: theme.chipBorder, borderWidth: 1 }}
          >
            <Trophy size={18} /> Skor
          </button>
        </div>
      </div>
    </div>
  );
}
