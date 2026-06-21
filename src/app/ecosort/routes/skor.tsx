import { useNavigate } from 'react-router';
import { ArrowLeft, Trophy } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

export default function EcoSortSkor() {
  const navigate = useNavigate();
  const bestScore = useGameStore(s => s.bestScore);

  return (
    <div className="min-h-screen bg-[#F6D6AD] text-gray-800 p-6 md:p-12">
      <div className="max-w-md mx-auto bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl text-center">
        <button onClick={() => navigate('/ecosort')} className="flex items-center gap-2 text-emerald-600 font-bold mb-6 hover:text-emerald-800">
          <ArrowLeft size={20} /> Kembali
        </button>
        <Trophy size={64} className="mx-auto text-yellow-500 mb-4" />
        <h1 className="text-3xl font-black mb-2">Skor Terbaik</h1>
        <p className="text-gray-600 mb-8">Ini adalah pencapaian tertinggi kamu dalam memilah sampah!</p>
        
        <div className="text-6xl font-black text-emerald-600 drop-shadow-sm">
          {bestScore}
        </div>
        <p className="text-sm text-emerald-800 font-bold mt-4">Poin</p>
      </div>
    </div>
  );
}
