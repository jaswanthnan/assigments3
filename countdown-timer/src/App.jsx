import { useState } from "react";
import useCountdown from "./hooks/useCountdown";
import TimerDisplay from "./components/TimerDisplay";
import TimerControls from "./components/TimerControls";

function App() {
  const [inputSeconds, setInputSeconds] = useState(60);

  const { timeLeft, isRunning, start, pause, reset } =
    useCountdown(inputSeconds);

  return (
    <div className="app-container">
      <h2>Countdown Timer</h2>

      <input
        type="number"
        value={inputSeconds}
        onChange={(e) => setInputSeconds(Number(e.target.value))}
        disabled={isRunning}
      />

      <TimerDisplay timeLeft={timeLeft} />

      <TimerControls
        isRunning={isRunning}
        timeLeft={timeLeft}
        onStart={start}
        onPause={pause}
        onReset={reset}
      />

      {timeLeft === 0 && <h3>Time is up!</h3>}
    </div>
  );
}

export default App;