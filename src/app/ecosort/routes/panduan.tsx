import { useNavigate } from 'react-router';
import { ArrowLeft } from 'lucide-react';

export default function EcoSortPanduan() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F6D6AD] text-gray-800 p-6 md:p-12">
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl">
        <button onClick={() => navigate('/ecosort')} className="flex items-center gap-2 text-emerald-600 font-bold mb-6 hover:text-emerald-800">
          <ArrowLeft size={20} /> Kembali
        </button>
        <h1 className="text-3xl font-black mb-6">Panduan Memilah Sampah</h1>
        
        <div className="space-y-6">
          <div className="bg-[#A8D8B9]/30 p-4 rounded-xl border border-[#A8D8B9]">
            <h2 className="text-xl font-bold text-emerald-800 mb-2">🟢 Organik</h2>
            <p className="text-sm opacity-90">Sampah yang mudah membusuk dan berasal dari alam. Bisa dijadikan kompos.</p>
            <p className="text-sm font-semibold mt-2">Contoh: Kulit pisang, sisa makanan, daun kering, ampas kopi.</p>
          </div>
          <div className="bg-[#fbbf24]/30 p-4 rounded-xl border border-[#fbbf24]">
            <h2 className="text-xl font-bold text-yellow-800 mb-2">🟡 Anorganik</h2>
            <p className="text-sm opacity-90">Sampah yang sulit atau tidak bisa membusuk. Sebagian besar bisa didaur ulang.</p>
            <p className="text-sm font-semibold mt-2">Contoh: Botol plastik, kantong kresek, kardus, kaleng.</p>
          </div>
          <div className="bg-[#F7A8A8]/30 p-4 rounded-xl border border-[#F7A8A8]">
            <h2 className="text-xl font-bold text-rose-800 mb-2">🔴 B3 (Bahan Berbahaya & Beracun)</h2>
            <p className="text-sm opacity-90">Sampah yang mengandung bahan berbahaya bagi lingkungan dan kesehatan.</p>
            <p className="text-sm font-semibold mt-2">Contoh: Baterai bekas, obat kadaluarsa, kaleng cat, obat nyamuk semprot.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
