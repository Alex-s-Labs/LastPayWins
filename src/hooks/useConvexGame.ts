"use client";

import { useQuery } from "convex/react";
import { useEffect } from "react";
import { useGameStore } from "@/store";
import type { GameStatus } from "@/types/payer";
import { api } from "../../convex/_generated/api";

const useConvexGame = () => {
  const game = useQuery(api.games.getCurrent);
  const onlineCount = useQuery(api.presence.getOnlineCount);
  const setGameState = useGameStore((s) => s.setGameState);

  useEffect(() => {
    if (!game) {
      setGameState({
        lnAddress: "",
        timestamp: 0,
        jackpot: 0,
        status: "LOADING" as GameStatus,
        memberCount: onlineCount ?? 0,
      });
      return;
    }

    setGameState({
      lnAddress: game.lnAddress,
      timestamp: game.timestamp,
      jackpot: game.jackpot,
      status: game.status as GameStatus,
      memberCount: onlineCount ?? 0,
    });
  }, [game, onlineCount, setGameState]);
};

export default useConvexGame;
