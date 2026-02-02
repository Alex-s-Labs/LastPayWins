import { fromSats } from "satcomma";
import { useGameStore } from "@/store";
import styles from "./Jackpot.module.css";

const Jackpot = () => {
  const { jackpot, status } = useGameStore();
  const jackpotSats = status === "LIVE" ? jackpot : 0;

  return (
    <div className={styles.jackpot}>
      <h1>₿ {fromSats(jackpotSats)}</h1>
    </div>
  );
};

export default Jackpot;
