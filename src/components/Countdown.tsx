import { useEffect, useState } from "react";
import { CountdownCircleTimer } from "react-countdown-circle-timer";
import { usePageVisibility } from "@/hooks/usePageVisibility";
import { NEXT_PUBLIC_CLOCK_DURATION } from "@/lib/publicEnvs";
import { useGameStore } from "@/store";
import styles from "./Countdown.module.css";

const duration = parseInt(NEXT_PUBLIC_CLOCK_DURATION);

type CountdownProps = {
  displayingInvoice: boolean;
};

type RenderTimeProps = {
  remainingTime: number;
  color: string;
};

const Countdown = ({ displayingInvoice }: CountdownProps) => {
  const { timestamp: lastPayerTimestamp, status, countdownKey } =
    useGameStore();
  const incrementCountdownKey = useGameStore((s) => s.incrementCountdownKey);

  const [initialTimeRemaining, setInitialTimeRemaining] = useState(duration);
  const isVisible = usePageVisibility();

  // Sync timer when visibility changes or game state updates
  useEffect(() => {
    console.warn("status", status);
    if (isVisible && status === "LIVE") {
      // Recalculate time remaining when returning to a live game
      let timeRemaining =
        (duration * 1000 + lastPayerTimestamp - Date.now()) / 1000;
      console.log("TIME REMAINING", timeRemaining);
      if (timeRemaining < 0) {
        timeRemaining = duration;
      }
      setInitialTimeRemaining(timeRemaining);
      incrementCountdownKey();
    } else if (status !== "LIVE") {
      // Reset timer for next game
      setInitialTimeRemaining(duration);
      incrementCountdownKey();
    }
  }, [isVisible, status, lastPayerTimestamp, incrementCountdownKey]);

  const renderTime = ({ remainingTime, color }: RenderTimeProps) => {
    if (remainingTime === 0) {
      return <p className={styles.timer}>Too late...</p>;
    }

    return (
      <div className={styles.timer}>
        <div className={styles.text}>Seconds</div>
        <div style={{ color }}>
          <div className={styles.value}>{remainingTime}</div>
        </div>
        <div className={styles.text}>Remaining</div>
      </div>
    );
  };

  return (
    <div className={styles.timerWrapper}>
      <CountdownCircleTimer
        isPlaying={isVisible && status === "LIVE"}
        key={countdownKey}
        duration={duration}
        initialRemainingTime={initialTimeRemaining}
        colors={["#004777", "#F7B801", "#A30000", "#A30000"]}
        colorsTime={[
          duration,
          Math.floor(duration * 0.5),
          Math.floor(duration * 0.25),
          0,
        ]}
        onComplete={() => ({})}
      >
        {renderTime}
      </CountdownCircleTimer>
      {displayingInvoice ? (
        <p className={styles.subtext}>
          Pay the invoice to {status === "LIVE" ? "reset" : "start"} the Timer.
        </p>
      ) : (
        <p className={styles.subtext}>Input your Lightning Address below.</p>
      )}
    </div>
  );
};

export default Countdown;
