import Scene from '../components/Scene';
import { useGameStore } from '../store/gameStore';
import { useNavigate } from 'react-router';

export default function EcoSortPlay() {
  const lives = useGameStore(s => s.lives);
  const navigate = useNavigate();

  return (
    <div className="w-screen h-screen overflow-hidden">
      <Scene />
      
      {lives <= 0 && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6">
            <h2 className="text-3xl font-black text-rose-500">Game Over</h2>
            <p className="text-gray-600">Nyawa kamu sudah habis!</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { useGameStore.getState().resetGame(); }}
                className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold"
              >
                Coba Lagi
              </button>
              <button 
                onClick={() => navigate('/ecosort')}
                className="w-full py-3 bg-gray-200 text-gray-800 rounded-xl font-bold"
              >
                Kembali ke Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
