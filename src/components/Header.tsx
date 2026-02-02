import { useGameStore } from "@/store";
import styles from "./Header.module.css";

const Header = () => {
  const status = useGameStore((s) => s.status);

  return (
    <header className={styles.description}>
      <h1>Last Pay Wins</h1>
      <h2>
        Pay the invoice to {status === "LIVE" ? "reset" : "start"} the timer.{" "}
      </h2>
      <h2>
        If the timer hits zero before someone else pays, you win the jackpot.
      </h2>
    </header>
  );
};
export default Header;
