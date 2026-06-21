import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useStore } from "../../store";
import { ArrowLeft, RotateCcw, Check, Sparkles, Star, Lightbulb, Trophy } from "lucide-react";

// Theme-based word pools using the new requested items (up to 8 chars to fit grid)
const WORD_POOLS = [
  {
    theme: "Organik & B3",
    words: ["PISANG", "KOPI", "DAUN", "NASI", "TELUR", "JERUK", "CAT", "KABEL"],
    grid: [
      ["P", "I", "S", "A", "N", "G", "C", "D"],
      ["A", "P", "I", "L", "A", "H", "A", "A"],
      ["N", "L", "K", "A", "B", "E", "L", "U"],
      ["N", "A", "O", "X", "Y", "Z", "W", "N"],
      ["R", "S", "P", "D", "A", "U", "N", "E"],
      ["G", "I", "I", "C", "T", "E", "L", "P"],
      ["A", "I", "L", "J", "E", "R", "U", "K"],
      ["T", "E", "L", "U", "R", "I", "K", "S"],
    ]
  },
  {
    theme: "Anorganik",
    words: ["BOTOL", "KRESEK", "GELAS", "KARDUS", "KERTAS", "TISU"],
    grid: [
      ["B", "O", "T", "O", "L", "Y", "Z", "W"],
      ["H", "K", "J", "A", "U", "A", "B", "C"],
      ["U", "R", "A", "R", "A", "K", "L", "M"],
      ["K", "E", "M", "P", "O", "S", "O", "P"],
      ["K", "S", "H", "O", "N", "E", "F", "G"],
      ["G", "E", "L", "A", "S", "I", "H", "K"],
      ["T", "K", "A", "R", "D", "U", "S", "N"],
      ["K", "E", "R", "T", "A", "S", "E", "S"],
    ]
  }
];

export function CariKata({ onClose }: { onClose: () => void }) {
  const { addXP } = useStore();
  const [poolIndex, setPoolIndex] = useState(0);
  const currentPool = WORD_POOLS[poolIndex];

  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [selectedCells, setSelectedCells] = useState<{ r: number; c: number }[]>([]);
  const [isSelecting, setIsSelecting] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);
  const [hintWord, setHintWord] = useState<string | null>(null);

  // Restart Level
  const initGame = (poolIdx: number) => {
    setPoolIndex(poolIdx);
    setFoundWords([]);
    setSelectedCells([]);
    setIsSelecting(false);
    setTimeLeft(60);
    setIsGameOver(false);
    setShowCelebration(false);
    setScore(0);
    setHintWord(null);
  };

  useEffect(() => {
    if (isGameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isGameOver, poolIndex]);

  useEffect(() => {
    if (timeLeft === 0 && !isGameOver) {
      endGame(false);
    }
  }, [timeLeft, isGameOver]);

  // Handle cell touch / mouse interactions
  const handleMouseDown = (r: number, c: number) => {
    if (isGameOver) return;
    setIsSelecting(true);
    setSelectedCells([{ r, c }]);
  };

  const handleMouseEnter = (r: number, c: number) => {
    if (!isSelecting || isGameOver) return;
    // Check if cell is adjacent to the last selected cell to avoid disjoint selection
    const last = selectedCells[selectedCells.length - 1];
    const isAdjacent = Math.abs(last.r - r) <= 1 && Math.abs(last.c - c) <= 1;
    const alreadySelected = selectedCells.some((cell) => cell.r === r && cell.c === c);

    if (isAdjacent && !alreadySelected) {
      setSelectedCells((prev) => [...prev, { r, c }]);
    }
  };

  const handleMouseUp = () => {
    if (!isSelecting || isGameOver) return;
    setIsSelecting(false);

    // Form word from selected cells
    const word = selectedCells.map((cell) => currentPool.grid[cell.r][cell.c]).join("");
    const wordReversed = word.split("").reverse().join("");

    let matchedWord = "";
    if (currentPool.words.includes(word) && !foundWords.includes(word)) {
      matchedWord = word;
    } else if (currentPool.words.includes(wordReversed) && !foundWords.includes(wordReversed)) {
      matchedWord = wordReversed;
    }

    if (matchedWord) {
      const newFound = [...foundWords, matchedWord];
      setFoundWords(newFound);
      setScore((s) => s + 100);
      setHintWord(null);

      // Check if all words found
      if (newFound.length === currentPool.words.length) {
        endGame(true);
      }
    }

    setSelectedCells([]);
  };

  const endGame = (isWin: boolean) => {
    setIsGameOver(true);
    if (isWin) {
      const bonusTime = timeLeft * 3;
      const totalXP = 50 + bonusTime;
      setEarnedXP(totalXP);
      addXP(totalXP, `Menyelesaikan Cari Kata: ${currentPool.theme}`);
      setShowCelebration(true);
    } else {
      setEarnedXP(10);
      addXP(10, `Mencoba Cari Kata: ${currentPool.theme}`);
    }
  };

  // Provide high-contrast helper hint
  const giveHint = () => {
    const unfound = currentPool.words.filter((w) => !foundWords.includes(w));
    if (unfound.length > 0) {
      const randomWord = unfound[Math.floor(Math.random() * unfound.length)];
      setHintWord(randomWord);
      setTimeout(() => setHintWord(null), 3000);
    }
  };

  return (
    <div className="bg-gradient-to-b from-sky-100 via-emerald-50 to-white min-h-[550px] rounded-[32px] border-4 border-emerald-400 p-6 md:p-8 relative shadow-2xl overflow-hidden font-sans">
      
      {/* Background Decor */}
      <div className="absolute -left-20 -top-20 w-48 h-48 rounded-full bg-emerald-200/40 blur-2xl pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 w-64 h-64 rounded-full bg-sky-200/40 blur-2xl pointer-events-none" />

      {/* Header Panel */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6 relative z-10 border-b-2 border-emerald-100 pb-4">
        <button onClick={onClose} className="flex items-center gap-2 bg-white hover:bg-slate-100 text-emerald-800 font-bold px-4 py-2.5 rounded-2xl active:scale-95 transition-all shadow-[0_4px_0_#d1fae5] border-2 border-emerald-200">
          <ArrowLeft size={18} /> Kembali
        </button>
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-black text-emerald-900 flex items-center justify-center gap-2 drop-shadow-sm">
            🧩 Game Cari Kata <Sparkles size={24} className="text-amber-400 animate-pulse" />
          </h1>
          <p className="text-emerald-700 font-extrabold text-sm mt-0.5">Tema: {currentPool.theme}</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Level Switcher */}
          <button 
            onClick={() => initGame(poolIndex === 0 ? 1 : 0)} 
            className="bg-white hover:bg-slate-100 text-sky-800 font-extrabold px-3 py-2.5 rounded-2xl border-2 border-sky-200 shadow-[0_4px_0_#e0f2fe] text-xs flex items-center gap-1.5"
          >
            Level Baru
          </button>
          
          <button 
            onClick={giveHint} 
            disabled={isGameOver}
            className="bg-amber-400 hover:bg-amber-500 text-amber-950 font-black px-4 py-2.5 rounded-2xl shadow-[0_4px_0_#92400e] active:scale-95 transition-all text-xs flex items-center gap-1.5 disabled:opacity-50"
          >
            <Lightbulb size={16} /> Bantuan
          </button>
        </div>
      </div>

      {/* Game Bar Dashboard */}
      <div className="grid grid-cols-3 gap-3 mb-6 max-w-lg mx-auto bg-emerald-900 text-white rounded-3xl p-4 shadow-xl border-4 border-emerald-950 relative z-10">
        <div className="text-center">
          <p className="text-[10px] text-emerald-300 font-black uppercase tracking-wider">Menit</p>
          <div className="text-xl font-extrabold text-amber-300 flex items-center justify-center gap-1">
            ⏱️ {timeLeft}s
          </div>
        </div>
        <div className="text-center border-x-2 border-emerald-950/40">
          <p className="text-[10px] text-emerald-300 font-black uppercase tracking-wider">Skor</p>
          <div className="text-xl font-black text-amber-300">⭐ {score}</div>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-emerald-300 font-black uppercase tracking-wider">Ketemu</p>
          <div className="text-xl font-black text-emerald-200">
            {foundWords.length}/{currentPool.words.length}
          </div>
        </div>
      </div>

      {hintWord && (
        <div className="bg-amber-50 border-4 border-amber-300 text-amber-900 py-2.5 px-4 rounded-2xl font-bold text-center mb-4 max-w-md mx-auto animate-bounce shadow-md">
          💡 Cari kata: <span className="font-extrabold underline tracking-widest text-emerald-800">{hintWord}</span>!
        </div>
      )}

      {/* Layout Grid & Word List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">
        
        {/* Word Search Grid Side */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <div 
            className="bg-emerald-950 p-4 rounded-[36px] shadow-2xl border-8 border-emerald-900 relative overflow-hidden select-none"
            onMouseLeave={handleMouseUp}
          >
            {/* Wooden Grid Panel */}
            <div className="grid grid-cols-8 gap-1.5 md:gap-2.5">
              {currentPool.grid.map((row, r) =>
                row.map((letter, c) => {
                  const isCellSelected = selectedCells.some((cell) => cell.r === r && cell.c === c);
                  
                  return (
                    <div
                      key={`${r}-${c}`}
                      onMouseDown={() => handleMouseDown(r, c)}
                      onMouseEnter={() => handleMouseEnter(r, c)}
                      onMouseUp={handleMouseUp}
                      style={{ touchAction: "none" }}
                      className={`
                        w-9 h-9 sm:w-11 sm:h-11 md:w-12 md:h-12 
                        flex items-center justify-center rounded-2xl md:rounded-[18px]
                        text-md sm:text-lg md:text-xl font-black transition-all cursor-pointer select-none
                        ${isCellSelected 
                          ? "bg-amber-400 text-amber-950 scale-105 border-b-4 border-amber-600 shadow-md rotate-3" 
                          : "bg-white border-2 border-emerald-800/40 text-emerald-950 shadow-[0_4px_0_#d1fae5] hover:bg-emerald-50 hover:translate-y-[-2px] hover:shadow-[0_6px_0_#d1fae5]"
                        }
                      `}
                    >
                      {letter}
                    </div>
                  );
                })
              )}
            </div>
          </div>
          <p className="text-emerald-800/70 text-xs font-bold text-center mt-3">
            💡 Tahan & seret mouse/jarimu secara horizontal, vertikal, atau diagonal untuk memilih kata!
          </p>
        </div>

        {/* Word Pool Status Box */}
        <div className="lg:col-span-4 bg-white/90 border-4 border-emerald-100 rounded-[30px] p-5 shadow-xl">
          <h3 className="text-emerald-900 font-extrabold text-base mb-4 flex items-center gap-2 border-b-2 border-emerald-50 pb-2">
            📋 Daftar Kata Tersembunyi
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {currentPool.words.map((word) => {
              const isFound = foundWords.includes(word);
              return (
                <div
                  key={word}
                  className={`
                    flex items-center gap-2 p-3 rounded-2xl font-black text-sm transition-all border-2
                    ${isFound
                      ? "bg-emerald-100 border-emerald-300 text-emerald-800 line-through opacity-80"
                      : "bg-slate-50 border-slate-100 text-slate-700"
                    }
                  `}
                >
                  <div className={`w-6 h-6 rounded-lg grid place-items-center ${isFound ? "bg-emerald-500 text-white" : "bg-slate-200 text-slate-500"}`}>
                    {isFound ? <Check size={14} strokeWidth={3} /> : <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />}
                  </div>
                  <span className="tracking-wider">{word}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Play Again Panel / Overlay */}
      <AnimatePresence>
        {isGameOver && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-emerald-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 rounded-[28px]"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 30 }} 
              animate={{ scale: 1, y: 0 }} 
              className="bg-white p-6 md:p-8 rounded-[38px] border-4 border-emerald-300 shadow-2xl max-w-md w-full text-center"
            >
              <div className="w-20 h-20 rounded-full bg-amber-100 text-amber-500 flex items-center justify-center mx-auto mb-4 border-4 border-amber-300 animate-bounce">
                <Trophy size={42} />
              </div>

              {showCelebration ? (
                <>
                  <h3 className="text-2xl font-black text-emerald-900 mb-2">🎉 Selamat, Hebat!</h3>
                  <p className="text-slate-600 font-bold mb-4">Kamu berhasil menemukan semua kata tersembunyi dengan cerdik!</p>
                  <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-emerald-800 font-extrabold text-xs">Poin Sowie Diperoleh:</span>
                    <span className="text-3xl font-black text-emerald-600 flex items-center gap-1 mt-1">
                      <Star className="fill-amber-400 text-amber-400 fill-current" size={24} /> +{earnedXP} XP
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-black text-rose-500 mb-2">⏳ Waktu Habis!</h3>
                  <p className="text-slate-600 font-bold mb-4">Waktu belajar habis, tapi tidak apa-apa! Mari coba lagi untuk terus meluncurkan ingatanmu.</p>
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl py-3 px-6 inline-flex flex-col items-center justify-center mb-6">
                    <span className="text-amber-800 font-extrabold text-xs">Poin Semangat:</span>
                    <span className="text-2xl font-black text-emerald-600 flex items-center gap-1 mt-1">
                      <Star size={20} className="fill-current text-emerald-500" /> +{earnedXP} XP
                    </span>
                  </div>
                </>
              )}

              <div className="flex gap-3">
                <button 
                  onClick={() => initGame(poolIndex)} 
                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black py-4 rounded-2xl transition-all shadow-[0_6px_0_#047857] active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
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
