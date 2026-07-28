import { useNavigate } from "react-router";
import { ChevronLeft, Trophy } from "lucide-react";
import { useGameStore } from "../store/gameStore";
import { useNavTheme } from "../../nav-theme-context";

export default function EcoSortSkor() {
  const navigate = useNavigate();
  const bestScore = useGameStore((s) => s.bestScore);
  const { theme } = useNavTheme();

  return (
    <div className="min-h-screen p-6 md:p-12 relative" style={{ backgroundColor: theme.pageBg, color: theme.headingColor }}>
      {/* Back Button */}
      <button
        onClick={() => navigate("/ecosort")}
        className="absolute top-6 left-6 z-50 flex items-center justify-center w-10 h-10 rounded-full shadow-md transition-transform hover:scale-105"
        style={{ backgroundColor: theme.btnBg, color: theme.btnColor }}
      >
        <ChevronLeft size={20} />
      </button>

      <div className="max-w-md mx-auto rounded-3xl p-8 shadow-xl text-center mt-12" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, borderWidth: 1 }}>
        <Trophy size={64} className="mx-auto mb-4" style={{ color: theme.accentColor }} />
        <h1 className="text-3xl font-black mb-2" style={{ color: theme.headingColor }}>Skor Terbaik</h1>
        <p className="mb-8" style={{ color: theme.bodyColor }}>
          Ini adalah pencapaian tertinggi kamu dalam memilah sampah!
        </p>

        <div className="text-6xl font-black drop-shadow-sm" style={{ color: theme.accentColor }}>
          {bestScore}
        </div>
        <p className="text-sm font-bold mt-4" style={{ color: theme.headingColor }}>Poin</p>
      </div>
    </div>
  );
}
