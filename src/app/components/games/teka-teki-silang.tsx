import { useState, useRef, useCallback, useEffect } from "react";
import { X, CheckCircle, RotateCcw, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavTheme } from "../../nav-theme-context";

// ─── CROSSWORD DEFINITION ───────────────────────────────────────────────────

const ROWS = 10;
const COLS = 11;

const WORDS = [
  {
    id: 1,
    dir: "across" as const,
    row: 0,
    col: 0,
    word: "SAMPAH",
    clue: "Semua benda yang sudah tidak dipakai dan dibuang.",
  },
  {
    id: 2,
    dir: "down" as const,
    row: 0,
    col: 3,
    word: "POHON",
    clue: "Tanaman besar yang menghasilkan oksigen untuk kita.",
  },
  {
    id: 3,
    dir: "down" as const,
    row: 0,
    col: 5,
    word: "HIJAU",
    clue: "Warna yang identik dengan alam dan tumbuhan.",
  },
  {
    id: 4,
    dir: "down" as const,
    row: 2,
    col: 6,
    word: "HUMUS",
    clue: "Lapisan tanah subur dari sisa makhluk hidup yang membusuk.",
  },
  {
    id: 5,
    dir: "across" as const,
    row: 3,
    col: 1,
    word: "OZON",
    clue: "Lapisan di atmosfer yang melindungi bumi dari sinar UV.",
  },
  {
    id: 6,
    dir: "down" as const,
    row: 3,
    col: 9,
    word: "ORGANIK",
    clue: "Jenis sampah yang mudah terurai karena berasal dari alam.",
  },
  {
    id: 7,
    dir: "across" as const,
    row: 4,
    col: 4,
    word: "BUMI",
    clue: "Planet tempat kita tinggal dan harus kita jaga.",
  },
  {
    id: 8,
    dir: "across" as const,
    row: 5,
    col: 4,
    word: "DAUR",
    clue: '"___ ulang" berarti mengolah sampah menjadi barang baru.',
  },
  {
    id: 9,
    dir: "down" as const,
    row: 5,
    col: 5,
    word: "ALAM",
    clue: "Lingkungan tempat semua makhluk hidup tinggal.",
  },
  {
    id: 10,
    dir: "across" as const,
    row: 6,
    col: 6,
    word: "SOLAR",
    clue: "Energi dari matahari yang ramah lingkungan.",
  },
];

type CellMeta = {
  letter: string;
  number?: number;
  across?: number;
  down?: number;
};

function buildGrid(): (CellMeta | null)[][] {
  const grid: (CellMeta | null)[][] = Array.from({ length: ROWS }, () =>
    Array(COLS).fill(null),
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
  const [selected, setSelected] = useState<{ r: number; c: number } | null>(
    null,
  );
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
          return (
            w.row === selected.r &&
            selected.c >= w.col &&
            selected.c < w.col + w.word.length
          );
        } else {
          return (
            w.col === selected.c &&
            selected.r >= w.row &&
            selected.r < w.row + w.word.length
          );
        }
      })
    : null;

  const isCellHighlighted = useCallback(
    (r: number, c: number) => {
      if (!activeWord) return false;
      if (activeWord.dir === "across") {
        return (
          activeWord.row === r &&
          c >= activeWord.col &&
          c < activeWord.col + activeWord.word.length
        );
      } else {
        return (
          activeWord.col === c &&
          r >= activeWord.row &&
          r < activeWord.row + activeWord.word.length
        );
      }
    },
    [activeWord],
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
    [selected],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (!selected) return;
      const { r, c } = selected;

      if (e.key === "Backspace") {
        const k = key(r, c);
        if (userInput[k]) {
          setUserInput((p) => {
            const n = { ...p };
            delete n[k];
            return n;
          });
        } else {
          if (direction === "across") moveFocus(0, -1);
          else moveFocus(-1, 0);
        }
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowRight") {
        moveFocus(0, 1);
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowLeft") {
        moveFocus(0, -1);
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowDown") {
        moveFocus(1, 0);
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowUp") {
        moveFocus(-1, 0);
        e.preventDefault();
        return;
      }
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
    [selected, direction, userInput, moveFocus],
  );

  const checkAnswers = () => {
    setChecked(true);
    const allCorrect = WORDS.every((w) =>
      w.word.split("").every((letter, i) => {
        const r = w.dir === "across" ? w.row : w.row + i;
        const c = w.dir === "across" ? w.col + i : w.col;
        return (userInput[key(r, c)] || "").toUpperCase() === letter;
      }),
    );
    if (allCorrect) setWon(true);
  };

  const reset = () => {
    setUserInput({});
    setChecked(false);
    setWon(false);
    setSelected(null);
  };

  const jumpToClue = (w: (typeof WORDS)[0]) => {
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

  const { theme } = useNavTheme();

  // Force a light-themed color palette for consistent light design that matches WEBSWAP branding
  const isDarkTheme = theme.id === "default" || theme.id === "neocity" || theme.id === "genxclub";

  // Define dynamic style tokens mapping to light/vibrant colors
  const bgGradient = isDarkTheme 
    ? "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #d1fae5 100%)" 
    : (theme.pageBgGradient || "linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 50%, #d1fae5 100%)");

  const headerBorderColor = isDarkTheme ? "rgba(16,185,129,0.15)" : theme.cardBorder;
  const headingTextColor = isDarkTheme ? "#0f2d1a" : theme.headingColor;
  const accentThemeColor = isDarkTheme ? "#10b981" : theme.accentColor;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: bgGradient, overflowY: "auto" }}
    >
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
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ 
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(12px)",
          borderColor: headerBorderColor
        }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-black/5"
            style={{ background: "rgba(0,0,0,0.05)", color: accentThemeColor }}
          >
            <X size={18} />
          </button>
          <div>
            <div style={{ color: headingTextColor, fontWeight: 900, fontSize: 17, fontFamily: "'DynaPuff', cursive" }}>
              🧩 Teka-Teki Silang
            </div>
            <div style={{ color: accentThemeColor, fontSize: 12, fontWeight: 600, fontFamily: "'DynaPuff', cursive" }}>
              Tema Lingkungan Hidup
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={reset}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full font-bold transition-all hover:scale-105 active:scale-95 shadow-sm border border-emerald-200"
            style={{
              background: "#ffffff",
              color: "#059669",
              fontSize: 13,
            }}
          >
            <RotateCcw size={14} /> Ulang
          </button>
          <button
            onClick={checkAnswers}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full font-black transition-all hover:scale-105 active:scale-95 shadow-md"
            style={{
              background: "linear-gradient(135deg,#10b981,#059669)",
              color: "#fff",
              fontSize: 13,
            }}
          >
            <CheckCircle size={14} /> Periksa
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
                className="mb-4 w-full max-w-sm rounded-2xl px-5 py-4 border-2 shadow-sm"
                style={{
                  background: "#ffffff",
                  borderColor: `${accentThemeColor}40`,
                }}
              >
                <div
                  style={{
                    color: accentThemeColor,
                    fontSize: 12,
                    fontWeight: 900,
                    marginBottom: 4,
                    fontFamily: "'DynaPuff', cursive",
                  }}
                >
                  {activeWord.id}.{" "}
                  {activeWord.dir === "across" ? "MENDATAR" : "MENURUN"}
                </div>
                <div style={{ color: "#1e293b", fontSize: 14, fontWeight: 600, lineHeight: 1.5 }}>
                  {activeWord.clue}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Crossword grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${COLS}, ${CELL}px)`,
              gap: 2,
              userSelect: "none",
            }}
          >
            {Array.from({ length: ROWS }).map((_, r) =>
              Array.from({ length: COLS }).map((_, c) => {
                const cell = GRID[r][c];
                const isSelected = selected?.r === r && selected?.c === c;
                const isHighlighted = isCellHighlighted(r, c);
                const status = getCellStatus(r, c);
                const typed = (userInput[key(r, c)] || "").toUpperCase();

                let bg = "#ffffff";
                if (!cell) bg = "transparent";
                else if (isSelected) bg = accentThemeColor;
                else if (isHighlighted) bg = `${accentThemeColor}20`;
                else if (status === "correct") bg = "#d1fae5";
                else if (status === "wrong") bg = "#fee2e2";
                else bg = "#ffffff";

                let borderColor = "#cbd5e1"; // nice clean grey border for standard cells
                if (isSelected) borderColor = accentThemeColor;
                else if (isHighlighted) borderColor = accentThemeColor;
                else if (status === "correct") borderColor = "#10b981";
                else if (status === "wrong") borderColor = "#ef4444";

                if (!cell) {
                  return (
                    <div
                      key={key(r, c)}
                      style={{ width: CELL, height: CELL }}
                    />
                  );
                }

                return (
                  <div
                    key={key(r, c)}
                    onClick={() => handleCellClick(r, c)}
                    className="shadow-sm font-bold transition-all duration-150 hover:scale-105 active:scale-95"
                    style={{
                      width: CELL,
                      height: CELL,
                      background: bg,
                      border: `2px solid ${borderColor}`,
                      borderRadius: 8,
                      cursor: "pointer",
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {cell.number && (
                      <span
                        style={{
                          position: "absolute",
                          top: 2,
                          left: 2.5,
                          fontSize: 8,
                          fontWeight: 800,
                          color: isSelected
                            ? "rgba(255,255,255,0.9)"
                            : isHighlighted
                              ? "#047857"
                              : "#64748b",
                          lineHeight: 1,
                        }}
                      >
                        {cell.number}
                      </span>
                    )}
                    <span
                      style={{
                        fontSize: 16,
                        fontWeight: 900,
                        color: isSelected
                          ? "#ffffff"
                          : status === "correct"
                            ? "#065f46"
                            : status === "wrong"
                              ? "#991b1b"
                              : "#1e293b",
                        letterSpacing: -0.5,
                        lineHeight: 1,
                      }}
                    >
                      {typed}
                    </span>
                  </div>
                );
              }),
            )}
          </div>
        </div>

        {/* Clues panel */}
        <div
          className="lg:w-80 xl:w-96 flex flex-col border-t lg:border-t-0 lg:border-l shadow-inner"
          style={{
            borderColor: "rgba(0,0,0,0.06)",
            background: "#ffffff",
          }}
        >
          {/* Tabs */}
          <div
            className="flex border-b"
            style={{ borderColor: "rgba(0,0,0,0.06)" }}
          >
            {(["across", "down"] as const).map((d) => (
              <button
                key={d}
                onClick={() => setClueTab(d)}
                className="flex-1 py-4 text-center transition-all font-bold"
                style={{
                  fontSize: 13,
                  fontFamily: "'DynaPuff', cursive",
                  color: clueTab === d ? accentThemeColor : "#64748b",
                  borderBottom:
                    clueTab === d
                      ? `3px solid ${accentThemeColor}`
                      : "3px solid transparent",
                  background: clueTab === d ? "rgba(16,185,129,0.04)" : "transparent",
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
                  className="w-full text-left px-5 py-3.5 transition-colors border-b border-slate-100 hover:bg-slate-50"
                  style={{
                    background: isActive
                      ? "rgba(16,185,129,0.08)"
                      : "transparent",
                    borderLeft: isActive
                      ? `4px solid ${accentThemeColor}`
                      : "4px solid transparent",
                  }}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 900,
                        color: wordDone
                          ? "#10b981"
                          : isActive
                            ? accentThemeColor
                            : "#475569",
                        fontFamily: "'DynaPuff', cursive",
                      }}
                    >
                      {w.id}.
                    </span>
                    {wordDone && (
                      <CheckCircle size={13} className="text-emerald-500 fill-emerald-100" />
                    )}
                  </div>
                  <p
                    style={{
                      fontSize: 13,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? "#0f2d1a" : "#475569",
                      lineHeight: 1.5,
                    }}
                  >
                    {w.clue}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div
            className="px-5 py-4 border-t bg-slate-50"
            style={{ borderColor: "rgba(0,0,0,0.06)" }}
          >
            <div
              style={{
                color: "#475569",
                fontSize: 11,
                marginBottom: 8,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Legenda
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { bg: accentThemeColor, label: "Dipilih", text: "#ffffff" },
                { bg: `${accentThemeColor}20`, border: `1.5px solid ${accentThemeColor}`, label: "Kata aktif" },
                { bg: "#d1fae5", border: "1.5px solid #10b981", label: "Benar" },
                { bg: "#fee2e2", border: "1.5px solid #ef4444", label: "Salah" },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-2">
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 4,
                      background: l.bg,
                      border: l.border || "none",
                    }}
                  />
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#475569" }}>
                    {l.label}
                  </span>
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
            style={{
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(8px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="rounded-3xl p-8 text-center max-w-sm mx-4 shadow-2xl border-4 animate-in fade-in"
              style={{
                background: "#ffffff",
                borderColor: `${accentThemeColor}`,
              }}
            >
              <div style={{ fontSize: 64 }} className="animate-bounce">🏆</div>
              <Trophy className="mx-auto mt-2 text-yellow-400 fill-yellow-100" size={40} />
              <h2
                style={{
                  color: "#0f2d1a",
                  fontWeight: 900,
                  fontSize: 24,
                  marginTop: 16,
                  fontFamily: "'DynaPuff', cursive",
                }}
              >
                Hebat Sekali!
              </h2>
              <p
                style={{
                  color: "#475569",
                  fontSize: 15,
                  fontWeight: 500,
                  marginTop: 10,
                  lineHeight: 1.6,
                }}
              >
                Kamu berhasil menyelesaikan semua teka-teki silang lingkungan
                hidup dengan sempurna!
              </p>
              <div className="flex gap-3 mt-8">
                <button
                  onClick={reset}
                  className="flex-1 py-3.5 rounded-2xl font-bold border border-emerald-200 transition-transform active:scale-95 animate-pulse"
                  style={{
                    background: "#ecfdf5",
                    color: "#059669",
                    fontSize: 14,
                  }}
                >
                  Main Lagi
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-2xl font-black shadow-md transition-transform active:scale-95 text-white"
                  style={{
                    background: "linear-gradient(135deg,#10b981,#059669)",
                    fontSize: 14,
                  }}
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
