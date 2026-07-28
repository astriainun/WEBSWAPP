import { useNavigate } from "react-router";
import { ChevronLeft } from "lucide-react";
import { useNavTheme } from "../../nav-theme-context";
import { TrashShape } from "../components/TrashShape";

export default function EcoSortPanduan() {
  const navigate = useNavigate();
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

      <div className="max-w-2xl mx-auto rounded-3xl p-8 shadow-xl mt-12" style={{ backgroundColor: theme.cardBg, borderColor: theme.cardBorder, borderWidth: 1 }}>
        <h1 className="text-3xl font-black mb-6" style={{ color: theme.headingColor }}>Panduan Memilah Sampah</h1>

        <div className="space-y-6">
          <div className="p-4 rounded-xl border flex gap-4" style={{ backgroundColor: "#A8D8B933", borderColor: "#A8D8B9" }}>
            <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full">
              <TrashShape shape="sphere" color="#4ade80" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ color: theme.headingColor }}>
                Organik
              </h2>
              <p className="text-sm opacity-90 mb-2" style={{ color: theme.bodyColor }}>
                Sampah yang mudah membusuk dan berasal dari alam. Bisa dijadikan kompos.
              </p>
              <p className="text-sm font-semibold" style={{ color: theme.headingColor }}>
                Contoh: Kulit pisang, sisa makanan, daun kering, ampas kopi.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl border flex gap-4" style={{ backgroundColor: "#fbbf2433", borderColor: "#fbbf24" }}>
            <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full">
              <TrashShape shape="cylinder" color="#3b82f6" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ color: theme.headingColor }}>
                Anorganik
              </h2>
              <p className="text-sm opacity-90 mb-2" style={{ color: theme.bodyColor }}>
                Sampah yang sulit atau tidak bisa membusuk. Sebagian besar bisa didaur ulang.
              </p>
              <p className="text-sm font-semibold" style={{ color: theme.headingColor }}>
                Contoh: Botol plastik, kantong kresek, kardus, kaleng.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl border flex gap-4" style={{ backgroundColor: "#F7A8A833", borderColor: "#F7A8A8" }}>
            <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center rounded-full">
              <TrashShape shape="box" color="#ef4444" className="w-8 h-8 object-contain" />
            </div>
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ color: theme.headingColor }}>
                B3 (Bahan Berbahaya & Beracun)
              </h2>
              <p className="text-sm opacity-90 mb-2" style={{ color: theme.bodyColor }}>
                Sampah yang mengandung bahan berbahaya bagi lingkungan dan kesehatan.
              </p>
              <p className="text-sm font-semibold" style={{ color: theme.headingColor }}>
                Contoh: Baterai bekas, obat kadaluarsa, kaleng cat, obat nyamuk semprot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
