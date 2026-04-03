import { useState, useEffect, useRef } from "react";

export default function useCountdown(initialSeconds) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  // Start timer
  const start = () => {
    if (timeLeft > 0) setIsRunning(true);
  };

  // Pause timer
  const pause = () => {
    setIsRunning(false);
  };

  // Reset timer
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(initialSeconds);
  };

  // Effect for interval
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  return { timeLeft, isRunning, start, pause, reset };
}