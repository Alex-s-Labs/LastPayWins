"use client";

import { Analytics } from "@vercel/analytics/react";
import { useEffect, useRef } from "react";
import { ToastContainer } from "react-toastify";
import {
  Countdown,
  CurrentWinner,
  Footer,
  Header,
  Input,
  Invoice,
  Jackpot,
  Loading,
} from "@/components";
import useConvexGame from "@/hooks/useConvexGame";
import { useConvexInvoice } from "@/hooks/useConvexInvoice";
import useConvexPresence from "@/hooks/useConvexPresence";
import { useLnurl } from "@/hooks/useLnurl";
import { useGameStore } from "@/store";
import type { GameStatus } from "@/types/payer";
import styles from "./page.module.css";
import { handleStatusUpdate } from "./utils";

export default function Home() {
  const initialRender = useRef(true);
  const prevGameRef = useRef<{ jackpot: number; lnAddress: string } | null>(
    null,
  );
  const existingStatusRef = useRef<GameStatus>("LOADING");

  const { userAddress, setUserAddress, isValidatingAddress, isValidAddress } =
    useLnurl();

  // Sync Convex data into the Zustand store
  useConvexGame();

  const { lnAddress, timestamp, jackpot, status, memberCount } =
    useGameStore();
  const incrementCountdownKey = useGameStore((s) => s.incrementCountdownKey);

  // Pass lnAddress to presence - this triggers invoice creation on heartbeat
  useConvexPresence({
    lnAddress: isValidAddress ? userAddress : null,
  });

  const { invoice } = useConvexInvoice({ isValidAddress });

  const isWinner = Boolean(userAddress && lnAddress === userAddress);

  useEffect(() => {
    if (initialRender.current) {
      initialRender.current = false;
      prevGameRef.current = { jackpot, lnAddress };
      return;
    }
    if (existingStatusRef.current === status) {
      prevGameRef.current = { jackpot, lnAddress };
      return;
    }

    const gameEnded =
      existingStatusRef.current === "LIVE" && status === "WAITING";
    const prevGame = prevGameRef.current;

    setTimeout(() => {
      existingStatusRef.current = status;
    }, 0);
    handleStatusUpdate(
      status,
      lnAddress,
      userAddress,
      gameEnded && prevGame ? prevGame.jackpot : jackpot,
      timestamp,
      gameEnded && prevGame
        ? Boolean(userAddress && prevGame.lnAddress === userAddress)
        : isWinner,
      gameEnded,
    );
    setTimeout(() => incrementCountdownKey(), 0);

    prevGameRef.current = { jackpot, lnAddress };
  }, [
    status,
    jackpot,
    lnAddress,
    timestamp,
    userAddress,
    isWinner,
    incrementCountdownKey,
  ]);

  return (
    <main className={styles.main}>
      <ToastContainer
        hideProgressBar={true}
        autoClose={3000}
        pauseOnFocusLoss={false}
        theme="dark"
        closeButton={false}
      />

      <Header />
      <Loading isLoading={status === "LOADING"}>
        <Jackpot />
        <div className={styles.center}>
          <div className={styles.stack}>
            <Countdown displayingInvoice={isValidAddress} />
            <CurrentWinner />
            <Input
              placeholder={"example@lightningaddress.com"}
              onChange={(e) => setUserAddress(e.target.value)}
              value={userAddress}
              isValidAddress={isValidAddress}
              isValidating={isValidatingAddress}
            />
            <div className={styles.online}>
              Players Online: <b>{memberCount}</b>
            </div>
          </div>
          {userAddress && isValidAddress && <Invoice invoice={invoice} />}
        </div>
      </Loading>
      <Footer />
      <Analytics />
    </main>
  );
}
