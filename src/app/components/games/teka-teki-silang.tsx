import { useState, useRef, useCallback, useEffect } from "react";
import { X, CheckCircle, RotateCcw, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// ─── CROSSWORD DEFINITION ───────────────────────────────────────────────────

const ROWS = 10;
const COLS = 11;

const WORDS = [
  { id: 1, dir: "across" as const, row: 0, col: 0, word: "SAMPAH", clue: "Semua benda yang sudah tidak dipakai dan dibuang." },
  { id: 2, dir: "down" as const, row: 0, col: 3, word: "POHON", clue: "Tanaman besar yang menghasilkan oksigen untuk kita." },
  { id: 3, dir: "down" as const, row: 0, col: 5, word: "HIJAU", clue: "Warna yang identik dengan alam dan tumbuhan." },
  { id: 4, dir: "down" as const, row: 2, col: 6, word: "HUMUS", clue: "Lapisan tanah subur dari sisa makhluk hidup yang membusuk." },
  { id: 5, dir: "across" as const, row: 3, col: 1, word: "OZON", clue: "Lapisan di atmosfer yang melindungi bumi dari sinar UV." },
  { id: 6, dir: "down" as const, row: 3, col: 9, word: "ORGANIK", clue: "Jenis sampah yang mudah terurai karena berasal dari alam." },
  { id: 7, dir: "across" as const, row: 4, col: 4, word: "BUMI", clue: "Planet tempat kita tinggal dan harus kita jaga." },
  { id: 8, dir: "across" as const, row: 5, col: 4, word: "DAUR", clue: "\"___ ulang\" berarti mengolah sampah menjadi barang baru." },
  { id: 9, dir: "down" as const, row: 5, col: 5, word: "ALAM", clue: "Lingkungan tempat semua makhluk hidup tinggal." },
  { id: 10, dir: "across" as const, row: 6, col: 6, word: "SOLAR", clue: "Energi dari matahari yang ramah lingkungan." },
];

type CellMeta = {
  letter: string;
  number?: number;
  across?: number;
  down?: number;
};

function buildGrid(): (CellMeta | null)[][] {
  const grid: (CellMeta | null)[][] = Array.from({ length: ROWS }, () =>
    Array(COLS).fill(null)
  );

  for (const w of WORDS) {
    for (let i = 0; i < w.word.length; i++) {
      const r = w.dir === "across" ? w.row : w.row + i;
      const c = w.dir === "across" ? w.col + i : w.col;
      if (!grid[r][c]) {
        grid[r][c] = { letter: w.word[i] };
      }
      if (w.dir === "across") {
        grid[r][c]!.across = w.id;
      } else {
        grid[r][c]!.down = w.id;
      }
    }
  }

  // Assign clue numbers sorted by position
  const starts = WORDS.map((w) => `${w.row},${w.col}`);
  const unique = [...new Set(starts)].sort((a, b) => {
    const [ar, ac] = a.split(",").map(Number);
    const [br, bc] = b.split(",").map(Number);
    return ar !== br ? ar - br : ac - bc;
  });

  unique.forEach((key, idx) => {
    const [r, c] = key.split(",").map(Number);
    grid[r][c]!.number = idx + 1;
  });

  return grid;
}

const GRID = buildGrid();

// ─── COMPONENT ──────────────────────────────────────────────────────────────

export function TekaTekiSilang({ onClose }: { onClose: () => void }) {
  const [userInput, setUserInput] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(null);
  const [direction, setDirection] = useState<"across" | "down">("across");
  const [checked, setChecked] = useState(false);
  const [won, setWon] = useState(false);
  const [clueTab, setClueTab] = useState<"across" | "down">("across");
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  const key = (r: number, c: number) => `${r},${c}`;

  // Active word based on selection + direction
  const activeWord = selected
    ? WORDS.find((w) => {
        if (w.dir !== direction) return false;
        if (w.dir === "across") {
          return w.row === selected.r && selected.c >= w.col && selected.c < w.col + w.word.length;
        } else {
          return w.col === selected.c && selected.r >= w.row && selected.r < w.row + w.word.length;
        }
      })
    : null;

  const isCellHighlighted = useCallback(
    (r: number, c: number) => {
      if (!activeWord) return false;
      if (activeWord.dir === "across") {
        return activeWord.row === r && c >= activeWord.col && c < activeWord.col + activeWord.word.length;
      } else {
        return activeWord.col === c && r >= activeWord.row && r < activeWord.row + activeWord.word.length;
      }
    },
    [activeWord]
  );

  const getCellStatus = (r: number, c: number) => {
    if (!checked) return "idle";
    const cell = GRID[r][c];
    if (!cell) return "idle";
    const typed = (userInput[key(r, c)] || "").toUpperCase();
    if (!typed) return "empty";
    return typed === cell.letter ? "correct" : "wrong";
  };

  const handleCellClick = (r: number, c: number) => {
    if (!GRID[r][c]) return;

    const cell = GRID[r][c]!;
    const hasAcross = !!cell.across;
    const hasDown = !!cell.down;

    if (selected?.r === r && selected?.c === c) {
      // Toggle direction
      if (hasAcross && hasDown) {
        setDirection((d) => (d === "across" ? "down" : "across"));
      }
    } else {
      setSelected({ r, c });
      // Pick direction smart: prefer current if available
      if (direction === "across" && !hasAcross && hasDown) setDirection("down");
      if (direction === "down" && !hasDown && hasAcross) setDirection("across");
    }
    hiddenInputRef.current?.focus();
  };

  const moveFocus = useCallback(
    (dr: number, dc: number) => {
      if (!selected) return;
      let { r, c } = selected;
      r += dr;
      c += dc;
      if (r >= 0 && r < ROWS && c >= 0 && c < COLS && GRID[r][c]) {
        setSelected({ r, c });
      }
    },
    [selected]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!selected) return;
      const { r, c } = selected;

      if (e.key === "Backspace") {
        const k = key(r, c);
        if (userInput[k]) {
          setUserInput((p) => { const n = { ...p }; delete n[k]; return n; });
        } else {
          if (direction === "across") moveFocus(0, -1);
          else moveFocus(-1, 0);
        }
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowRight") { moveFocus(0, 1); e.preventDefault(); return; }
      if (e.key === "ArrowLeft") { moveFocus(0, -1); e.preventDefault(); return; }
      if (e.key === "ArrowDown") { moveFocus(1, 0); e.preventDefault(); return; }
      if (e.key === "ArrowUp") { moveFocus(-1, 0); e.preventDefault(); return; }
      if (e.key === "Tab") {
        e.preventDefault();
        setDirection((d) => (d === "across" ? "down" : "across"));
        return;
      }

      const ch = e.key.toUpperCase();
      if (/^[A-Z]$/.test(ch)) {
        setUserInput((p) => ({ ...p, [key(r, c)]: ch }));
        if (direction === "across") moveFocus(0, 1);
        else moveFocus(1, 0);
        e.preventDefault();
      }
    },
    [selected, direction, userInput, moveFocus]
  );

  const checkAnswers = () => {
    setChecked(true);
    const allCorrect = WORDS.every((w) =>
      w.word.split("").every((letter, i) => {
        const r = w.dir === "across" ? w.row : w.row + i;
        const c = w.dir === "across" ? w.col + i : w.col;
        return (userInput[key(r, c)] || "").toUpperCase() === letter;
      })
    );
    if (allCorrect) setWon(true);
  };

  const reset = () => {
    setUserInput({});
    setChecked(false);
    setWon(false);
    setSelected(null);
  };

  const jumpToClue = (w: typeof WORDS[0]) => {
    setSelected({ r: w.row, c: w.col });
    setDirection(w.dir);
    setClueTab(w.dir);
    hiddenInputRef.current?.focus();
  };

  // Mobile: intercept actual input
  const handleHiddenInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selected || !GRID[selected.r][selected.c]) return;
    const val = e.target.value.slice(-1).toUpperCase();
    if (/^[A-Z]$/.test(val)) {
      setUserInput((p) => ({ ...p, [key(selected.r, selected.c)]: val }));
      if (direction === "across") moveFocus(0, 1);
      else moveFocus(1, 0);
    }
    e.target.value = "";
  };

  // Focus hidden input when game mounts
  useEffect(() => {
    hiddenInputRef.current?.focus();
  }, []);

  const CELL = 34; // px

  const acrossClues = WORDS.filter((w) => w.dir === "across");
  const downClues = WORDS.filter((w) => w.dir === "down");

  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{ background: "#0f1a12", overflowY: "auto" }}>
      {/* Hidden keyboard capture */}
      <input
        ref={hiddenInputRef}
        onKeyDown={handleKeyDown}
        onChange={handleHiddenInput}
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
        readOnly={false}
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-emerald-900/40" style={{ background: "#111c14" }}>
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.06)" }}>
            <X size={16} className="text-emerald-400" />
          </button>
          <div>
            <div style={{ color: "#d1fae5", fontWeight: 700, fontSize: 16 }}>🧩 Teka-Teki Silang</div>
            <div style={{ color: "#4ade80", fontSize: 11 }}>Tema Lingkungan Hidup</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(255,255,255,0.06)", color: "#86efac", fontSize: 12 }}
          >
            <RotateCcw size={13} /> Ulang
          </button>
          <button
            onClick={checkAnswers}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ background: "linear-gradient(135deg,#16a34a,#15803d)", color: "#fff", fontSize: 12, fontWeight: 700 }}
          >
            <CheckCircle size={13} /> Periksa
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row gap-0 overflow-auto">
        {/* Grid area */}
        <div className="flex flex-col items-center justify-start py-6 px-4 lg:flex-1">
          {/* Active clue hint */}
          <AnimatePresence>
            {activeWord && (
              <motion.div
                key={activeWord.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="mb-4 w-full max-w-sm rounded-2xl px-4 py-3"
                style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)" }}
              >
                <div style={{ color: "#4ade80", fontSize: 11, fontWeight: 700, marginBottom: 2 }}>
                  {activeWord.id}. {activeWord.dir === "across" ? "MENDATAR" : "MENURUN"}
                </div>
                <div style={{ color: "#d1fae5", fontSize: 13 }}>{activeWord.clue}</div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Crossword grid */}
          <div
            style={{ display: "grid", gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`, gap: 2, userSelect: "none" }}
          >
            {Array.from({ length: ROWS }).map((_, r) =>
              Array.from({ length: COLS }).map((_, c) => {
                const cell = GRID[r][c];
                const isSelected = selected?.r === r && selected?.c === c;
                const isHighlighted = isCellHighlighted(r, c);
                const status = getCellStatus(r, c);
                const typed = (userInput[key(r, c)] || "").toUpperCase();

                let bg = "#1a2b1c";
                if (!cell) bg = "transparent";
                else if (isSelected) bg = "#22c55e";
                else if (isHighlighted) bg = "#14532d";
                else if (status === "correct") bg = "#166534";
                else if (status === "wrong") bg = "#7f1d1d";
                else bg = "#1e3320";

                let borderColor = "rgba(255,255,255,0.04)";
                if (isSelected) borderColor = "#4ade80";
                else if (isHighlighted) borderColor = "#16a34a";
                else if (status === "correct") borderColor = "#22c55e";
                else if (status === "wrong") borderColor = "#ef4444";

                if (!cell) {
                  return <div key={key(r, c)} style={{ width: CELL, height: CELL }} />;
                }

                return (
                  <div
                    key={key(r, c)}
                    onClick={() => handleCellClick(r, c)}
                    style={{
                      width: CELL,
                      height: CELL,
                      background: bg,
                      border: `1.5px solid ${borderColor}`,
                      borderRadius: 5,
                      cursor: "pointer",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "background 0.15s, border-color 0.15s",
                    }}
                  >
                    {cell.number && (
                      <span
                        style={{
                          position: "absolute",
                          top: 2,
                          left: 2.5,
                          fontSize: 7.5,
                          fontWeight: 700,
                          color: isSelected ? "#064e3b" : isHighlighted ? "#86efac" : "#4ade80",
                          lineHeight: 1,
                        }}
                      >
                        {cell.number}
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 800,
                        color: isSelected
                          ? "#052e16"
                          : status === "correct"
                          ? "#86efac"
                          : status === "wrong"
                          ? "#fca5a5"
                          : "#d1fae5",
                        letterSpacing: -0.5,
                        lineHeight: 1,
                      }}
                    >
                      {typed}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Clues panel */}
        <div
          className="lg:w-72 xl:w-80 flex flex-col border-t lg:border-t-0 lg:border-l"
          style={{ borderColor: "rgba(255,255,255,0.06)", background: "#111c14" }}
        >
          {/* Tabs */}
          <div className="flex border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            {(["across", "down"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setClueTab(d)}
                className="flex-1 py-3 text-center transition-colors"
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: clueTab === d ? "#4ade80" : "#4b7055",
                  borderBottom: clueTab === d ? "2px solid #22c55e" : "2px solid transparent",
                  background: "transparent",
                }}
              >
                {d === "across" ? "↔ Mendatar" : "↕ Menurun"}
              </button>
            ))}
          </div>

          {/* Clue list */}
          <div className="flex-1 overflow-y-auto py-2">
            {(clueTab === "across" ? acrossClues : downClues).map((w) => {
              const isActive = activeWord?.id === w.id;
              const wordDone = w.word.split("").every((letter, i) => {
                const r = w.dir === "across" ? w.row : w.row + i;
                const c = w.dir === "across" ? w.col + i : w.col;
                return (userInput[key(r, c)] || "").toUpperCase() === letter;
              });

              return (
                <button
                  key={w.id}
                  onClick={() => jumpToClue(w)}
                  className="w-full text-left px-4 py-3 transition-colors"
                  style={{
                    background: isActive ? "rgba(34,197,94,0.12)" : "transparent",
                    borderLeft: isActive ? "3px solid #22c55e" : "3px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: wordDone ? "#4ade80" : isActive ? "#86efac" : "#4b7055",
                      }}
                    >
                      {w.id}.
                    </span>
                    {wordDone && <CheckCircle size={11} className="text-emerald-400" />}
                  </div>
                  <p style={{ fontSize: 12, color: isActive ? "#d1fae5" : "#6b9e72", lineHeight: 1.5 }}>
                    {w.clue}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="px-4 py-3 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
            <div style={{ color: "#4b7055", fontSize: 11, marginBottom: 6, fontWeight: 600 }}>Legenda</div>
            <div className="flex items-center gap-3">
              {[
                { bg: "#22c55e", label: "Dipilih" },
                { bg: "#14532d", label: "Kata aktif" },
                { bg: "#166534", label: "Benar" },
                { bg: "#7f1d1d", label: "Salah" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1">
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: l.bg }} />
                  <span style={{ fontSize: 9, color: "#4b7055" }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Win overlay */}
      <AnimatePresence>
        {won && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center"
            style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-3xl p-8 text-center max-w-xs mx-4"
              style={{ background: "#111c14", border: "1px solid rgba(34,197,94,0.3)" }}
            >
              <div style={{ fontSize: 56 }}>🏆</div>
              <Trophy className="mx-auto mt-2 text-yellow-400" size={32} />
              <h2 style={{ color: "#d1fae5", fontWeight: 800, fontSize: 22, marginTop: 12 }}>
                Hebat sekali!
              </h2>
              <p style={{ color: "#6b9e72", fontSize: 14, marginTop: 8, lineHeight: 1.6 }}>
                Kamu berhasil menyelesaikan semua teka-teki silang lingkungan hidup!
              </p>
              <div className="flex gap-3 mt-6">
                <button
                  onClick={reset}
                  className="flex-1 py-3 rounded-2xl"
                  style={{ background: "rgba(255,255,255,0.06)", color: "#86efac", fontSize: 13, fontWeight: 600 }}
                >
                  Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl"
                  style={{ background: "linear-gradient(135deg,#16a34a,#15803d)", color: "#fff", fontSize: 13, fontWeight: 700 }}
                >
                  Selesai
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
