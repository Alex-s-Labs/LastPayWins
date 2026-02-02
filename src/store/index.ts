"use client";

import { create } from "zustand";
import type { GameStatus } from "@/types/payer";

type GameState = {
  lnAddress: string;
  timestamp: number;
  jackpot: number;
  status: GameStatus;
  memberCount: number;
  countdownKey: number;
};

type GameActions = {
  setGameState: (state: Partial<GameState>) => void;
  incrementCountdownKey: () => void;
};

type GameStore = GameState & GameActions;

export const useGameStore = create<GameStore>((set) => ({
  lnAddress: "",
  timestamp: 0,
  jackpot: 0,
  status: "LOADING",
  memberCount: 0,
  countdownKey: 0,

  setGameState: (partial) => set(partial),
  incrementCountdownKey: () =>
    set((state) => ({ countdownKey: state.countdownKey + 1 })),
}));
