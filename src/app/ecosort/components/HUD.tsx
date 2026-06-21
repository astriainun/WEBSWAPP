import { useGameStore } from '../store/gameStore';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router';

export default function HUD() {
  const { level, score, lives, combo, bestScore } = useGameStore();
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col p-6">
      <div className="flex justify-between items-start">
        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-lg flex flex-col gap-2">
          <div className="text-xl font-bold text-gray-800">Level {level}</div>
          <div className="text-3xl font-black text-emerald-600">Skor: {score}</div>
          {combo > 1 && (
            <div className="text-sm font-bold text-orange-500 animate-bounce">
              Combo x{combo}!
            </div>
          )}
        </div>
        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 shadow-lg flex items-center gap-2">
          {Array.from({ length: 3 }).map((_, i) => (
            <Heart 
              key={i} 
              className={`w-8 h-8 ${i < lives ? 'text-rose-500 fill-rose-500' : 'text-gray-300'}`} 
            />
          ))}
        </div>
      </div>
      <div className="mt-auto flex justify-between">
        <button 
          onClick={() => navigate('/ecosort')}
          className="pointer-events-auto bg-white hover:bg-gray-50 text-gray-800 font-bold py-2 px-4 rounded-full shadow-md transition-all"
        >
          Kembali
        </button>
      </div>
    </div>
  );
}
