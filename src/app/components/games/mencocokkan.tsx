import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import {
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Star,
  Trophy,
  Heart,
} from "lucide-react";
import { ITEMS, TrashItem } from "../../ecosort/data/items";

interface CardInfo extends TrashItem {
  uniqueId: string;
}

export function Mencocokkan({ onClose }: { onClose: () => void }) {
  const { addXP } = useStore();
  const [cards, setCards] = useState<CardInfo[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [lives, setLives] = useState(12); // Maximum of 12 wrong tries allowed
  const [isWon, setIsWon] = useState(false);
  const [isLost, setIsLost] = useState(false);
  const [showMatchPop, setShowMatchPop] = useState<string | null>(null);

  // Initialize and shuffle deck
  const setupGame = () => {
    // Pick 6 random distinct items
    const shuffledItems = [...ITEMS]
      .sort(() => Math.random() - 0.5)
      .slice(0, 6);

    // Generate pairs
    const deck = [...shuffledItems, ...shuffledItems].map((item, idx) => ({
      ...item,
      uniqueId: `${item.id}-${idx}`,
    }));

    // Shuffle
    const shuffled = deck.sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlippedIndices([]);
    setMatchedIds([]);
    setMoves(0);
    setLives(12);
    setIsWon(false);
    setIsLost(false);
    setShowMatchPop(null);
  };

  useEffect(() => {
    setupGame();
  }, []);

  const handleCardClick = (index: number) => {
    if (
      flippedIndices.length >= 2 ||
      flippedIndices.includes(index) ||
      matchedIds.includes(cards[index].id) ||
      isWon ||
      isLost
    ) {
      return;
    }

    const nextFlipped = [...flippedIndices, index];
    setFlippedIndices(nextFlipped);

    if (nextFlipped.length === 2) {
      const firstIdx = nextFlipped[0];
      const secondIdx = nextFlipped[1];
      setMoves((m) => m + 1);

      if (cards[firstIdx].id === cards[secondIdx].id) {
        // MATCH found!
        const matchItem = cards[firstIdx];
        setTimeout(() => {
          setMatchedIds((prev) => [...prev, matchItem.id]);
          setFlippedIndices([]);
          setShowMatchPop(
            `Cocok! ${matchItem.name} adalah Sampah ${matchItem.category}!`,
          );
          setTimeout(() => setShowMatchPop(null), 1600);
        }, 300);
      } else {
        // NO MATCH
        setTimeout(() => {
          setFlippedIndices([]);
          setLives((l) => Math.max(0, l - 1));
        }, 1200);
      }
    }
  };

  // Check defeat condition
  useEffect(() => {
    if (lives === 0 && !isWon && !isLost) {
      setIsLost(true);
      addXP(15, "Mencoba Game Mencocokkan");
    }
  }, [lives, isWon, isLost, addXP]);

  // Check victory condition
  useEffect(() => {
    if (matchedIds.length === 6 && cards.length > 0) {
      setIsWon(true);
      const leftoverBonus = lives * 8;
      const finalXP = 60 + leftoverBonus;
      addXP(finalXP, "Menyelesaikan Game Mencocokkan Kartu");
    }
  }, [matchedIds, lives, cards.length, addXP]);

  const getCardColor = (category: string) => {
    if (category === "organik")
      return "bg-emerald-100 border-emerald-300 text-emerald-800";
    if (category === "anorganik")
      return "bg-sky-100 border-sky-300 text-sky-800";
    return "bg-rose-100 border-rose-300 text-rose-800";
  };

  const getCategoryTheme = (category: string) => {
    if (category === "organik")
      return "bg-emerald-700 text-white border-emerald-900";
    if (category === "anorganik") return "bg-sky-700 text-white border-sky-900";
    return "bg-rose-700 text-white border-rose-900";
  };

  return (
    <div className="bg-gradient-to-b from-purple-100 via-rose-50 to-white min-h-[550px] rounded-[32px] border-4 border-rose-400 p-6 md:p-8 relative shadow-2xl overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute -left-20 -top-20 w-48 h-48 rounded-full bg-rose-200/40 blur-2xl pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-purple-200/40 blur-2xl pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 relative z-10 border-b-2 border-rose-100 pb-4">
        <button
          onClick={onClose}
          className="flex items-center gap-2 bg-white hover:bg-slate-100 text-rose-800 font-bold px-4 py-2.5 rounded-2xl active:scale-95 transition-all shadow-[0_4px_0_#ffe4e6] border-2 border-rose-200"
        >
          <ArrowLeft size={18} /> Kembali
        </button>
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-black text-rose-900 flex items-center justify-center gap-2 drop-shadow-sm">
            🎴 Game Mencocokkan{" "}
            <Sparkles size={24} className="text-amber-400 animate-pulse" />
          </h1>
          <p className="text-rose-700 font-extrabold text-sm mt-0.5">
            Uji hafalan jenis sampahmu di balik kartu ajaib!
          </p>
        </div>
        <button
          onClick={setupGame}
          className="bg-white hover:bg-slate-100 text-rose-800 font-black px-4 py-2.5 rounded-2xl border-2 border-rose-200 shadow-[0_4px_0_#ffe4e6] text-xs flex items-center gap-1.5 active:scale-95 transition-transform"
        >
          <RotateCcw size={16} /> Atur Ulang
        </button>
      </div>

      {/* Info Stats Bar */}
      <div className="grid grid-cols-2 gap-4 mb-6 max-w-sm mx-auto bg-rose-950 text-white rounded-3xl p-4 shadow-xl border-4 border-rose-900 relative z-10">
        <div className="text-center border-r border-rose-900/40">
          <p className="text-[10px] text-rose-300 font-black uppercase tracking-wider">
            Langkah Kamu
          </p>
          <div className="text-2xl font-black text-amber-300">⚡ {moves}</div>
        </div>
        <div className="text-center flex flex-col items-center justify-center">
          <p className="text-[10px] text-rose-300 font-black uppercase tracking-wider">
            Kesempatan Salah
          </p>
          <div className="text-2xl font-black text-rose-400 flex items-center gap-1 justify-center">
            <Heart
              className="fill-rose-500 text-rose-500 inline-block"
              size={20}
            />{" "}
            {lives}
          </div>
        </div>
      </div>

      {showMatchPop && (
        <div className="bg-emerald-50 border-4 border-emerald-300 text-emerald-900 py-3 px-6 rounded-2xl font-black text-center mb-6 max-w-md mx-auto animate-bounce shadow-md">
          🎉 {showMatchPop}!
        </div>
      )}

      {/* Cards Board Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 max-w-4xl mx-auto relative z-10">
        {cards.map((card, idx) => {
          const isFlipped =
            flippedIndices.includes(idx) || matchedIds.includes(card.id);
          const isMatched = matchedIds.includes(card.id);

          return (
            <div
              key={card.uniqueId}
              onClick={() => handleCardClick(idx)}
              className="h-28 sm:h-36 relative cursor-pointer select-none group"
              style={{ perspective: "1000px" }}
            >
              {/* Inner container to hold flip state */}
              <div
                className="w-full h-full rounded-3xl transition-all duration-500 ease-out"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                }}
              >
                {/* CARD BACK SIDE WITH PREMIUM 3D CUSTOM VECTOR */}
                <div
                  className="absolute w-full h-full rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-800 border-4 border-white shadow-[0_8px_0_#064e3b] flex flex-col items-center justify-center text-white font-black group-hover:scale-105 transition-all duration-300 relative overflow-hidden"
                  style={{ backfaceVisibility: "hidden" }}
                >
                  <div className="w-11 h-11 rounded-xl border-2 border-emerald-300/40 bg-emerald-950/40 flex items-center justify-center rotate-45 transform">
                    <span className="rotate-45 text-emerald-200 text-sm font-black animate-pulse">
                      🌱
                    </span>
                  </div>
                  <div className="absolute bottom-2 text-[9px] uppercase tracking-wider font-extrabold text-emerald-200/60 font-mono">
                    ECO PARTNER
                  </div>
                </div>

                {/* CARD FRONT SIDE */}
                <div
                  className={`absolute w-full h-full rounded-3xl border-4 shadow-[0_8px_0_#92400e] flex flex-col items-center justify-center p-2 text-center ${getCardColor(card.category)} ${isMatched ? "opacity-60 blur-[0.2px] shadow-none scale-95" : ""}`}
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                >
                  <div className="text-[10px] font-black tracking-tight leading-tight uppercase w-full break-words">
                    {card.name}
                  </div>
                  <div
                    className={`${getCategoryTheme(card.category)} font-black text-[9px] rounded-full px-2 py-0.5 mt-2 scale-90 border-b-2 leading-none`}
                  >
                    {card.category}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Endgame Panels */}
      <AnimatePresence>
        {(isWon || isLost) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-rose-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 rounded-[28px]"
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white p-6 md:p-8 rounded-[38px] border-4 border-rose-300 shadow-2xl max-w-sm w-full text-center hover:scale-101 transition-transform"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4 border-4 border-amber-300 animate-bounce">
                <Trophy size={42} />
              </div>

              {isWon ? (
                <>
                  <h3 className="text-2xl font-black text-emerald-900 mb-2">
                    🎉 Cocok Sempurna!
                  </h3>
                  <p className="text-slate-600 font-bold mb-4">
                    Kamu sangat cerdas memilah sampah Organik, Anorganik, dan B3
                    dengan betul!
                  </p>
                  <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-rose-800 font-extrabold text-xs">
                      Poin Sowie Berhasil Masuk:
                    </span>
                    <span className="text-3xl font-black text-rose-600 flex items-center gap-1 mt-1 animate-pulse">
                      <Star
                        className="fill-amber-400 text-amber-400 fill-current"
                        size={24}
                      />{" "}
                      +{60 + lives * 8} XP
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-black text-rose-500 mb-2">
                    💔 Kesempatan Habis!
                  </h3>
                  <p className="text-slate-600 font-bold mb-4">
                    Mari bermain lagi untuk melatih memori kelestarian
                    lingkunganmu!
                  </p>
                  <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-rose-800 font-extrabold text-xs">
                      Poin Hiburan:
                    </span>
                    <span className="text-2xl font-black text-rose-600 flex items-center gap-1 mt-1">
                      <Star size={20} className="fill-current text-rose-500" />{" "}
                      +15 XP
                    </span>
                  </div>
                </>
              )}

              <div className="flex gap-3">
                <button
                  onClick={setupGame}
                  className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-black py-4 rounded-2xl transition-all shadow-[0_6px_0_#9f1239] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
                >
                  <RotateCcw size={18} /> Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black py-4 rounded-2xl border-2 border-slate-200 transition-all shadow-[0_4px_0_#cbd5e1] active:translate-y-1 active:shadow-none"
                >
                  Keluar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
