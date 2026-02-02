import { fromSats } from "satcomma";
import { useGameStore } from "@/store";
import styles from "./CurrentWinner.module.css";

const CurrentWinner = () => {
  const { lnAddress, status, jackpot } = useGameStore();
  const currentWinner = lnAddress || "Anon";
  const isActive = status === "LIVE";

  return (
    <div className={styles.block}>
      <div>
        <div className={styles.line}>
          <p>{isActive ? "Current " : "Previous "} Winner:</p>
        </div>
        <p className={styles.winner}>
          <b className={styles.line}>{currentWinner}</b>
        </p>
      </div>
      {!isActive && <p>₿ {fromSats(jackpot)}</p>}
    </div>
  );
};
export default CurrentWinner;
