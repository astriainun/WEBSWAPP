import { useNavigate } from 'react-router';
import { ArrowRight, Info, Trophy } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { useEffect } from 'react';

export default function EcoSortLanding() {
  const navigate = useNavigate();
  const resetGame = useGameStore(s => s.resetGame);

  useEffect(() => {
    resetGame();
  }, [resetGame]);

  return (
    <div className="min-h-screen bg-[#F6D6AD] text-gray-800 flex flex-col items-center justify-center p-6 text-center font-bold">
      <div className="max-w-md w-full bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-2xl space-y-6">
        <h1 className="text-4xl lg:text-5xl font-black text-emerald-600 mb-2">EcoSort 3D</h1>
        <p className="text-lg opacity-80 text-gray-700">Cozy Waste Sorting Game</p>
        
        <div className="flex gap-4 items-center justify-center py-4">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-[#A8D8B9] shadow-md border-4 border-white flex items-center justify-center">🌱</div>
            <span className="text-xs">Organik</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-[#fbbf24] shadow-md border-4 border-white flex items-center justify-center">🥤</div>
            <span className="text-xs">Anorganik</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-[#F7A8A8] shadow-md border-4 border-white flex items-center justify-center">🔋</div>
            <span className="text-xs">B3</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/ecosort/play')}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-400 text-white text-xl font-black shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          Mulai Main <ArrowRight />
        </button>

        <div className="flex justify-between gap-4 pt-4">
          <button 
            onClick={() => navigate('/ecosort/panduan')}
            className="flex-1 py-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all flex items-center justify-center gap-2"
          >
            <Info size={18} /> Panduan
          </button>
          <button 
            onClick={() => navigate('/ecosort/skor')}
            className="flex-1 py-3 rounded-xl bg-white/50 hover:bg-white/80 transition-all flex items-center justify-center gap-2"
          >
            <Trophy size={18} /> Skor
          </button>
        </div>
      </div>
    </div>
  );
}
