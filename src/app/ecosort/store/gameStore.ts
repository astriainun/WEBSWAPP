import { create } from "zustand";
import { safeStorage } from "../../utils/storage";

interface GameState {
  gameId: number;
  level: number;
  score: number;
  lives: number;
  combo: number;
  bestScore: number;
  setLevel: (l: number) => void;
  addScore: (s: number) => void;
  loseLife: () => void;
  resetGame: () => void;
  resetLevel: () => void;
}

export const useGameStore = create<GameState>((set) => ({
  gameId: 0,
  level: 1,
  score: 0,
  lives: 3,
  combo: 0,
  bestScore: parseInt(safeStorage.getItem("ecosort:best") || "0") || 0,

  setLevel: (l) => set({ level: l }),

  addScore: (s) =>
    set((state) => {
      const newScore = state.score + s;
      if (newScore > state.bestScore)
        safeStorage.setItem("ecosort:best", newScore.toString());
      return {
        score: newScore,
        combo: state.combo + 1,
        bestScore: Math.max(state.bestScore, newScore),
      };
    }),

  loseLife: () =>
    set((state) => ({ lives: Math.max(0, state.lives - 1), combo: 0 })),

  resetGame: () =>
    set((state) => ({
      gameId: state.gameId + 1,
      level: 1,
      score: 0,
      lives: 3,
      combo: 0,
    })),

  resetLevel: () => set({ combo: 0 }),
}));
