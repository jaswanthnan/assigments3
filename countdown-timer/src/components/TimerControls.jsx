export default function TimerControls({
  isRunning,
  timeLeft,
  onStart,
  onPause,
  onReset,
}) {
  return (
    <div className="controls">
      <button
        className="start-btn"
        onClick={onStart}
        disabled={isRunning || timeLeft === 0}
      >
        Start
      </button>

      <button
        className="pause-btn"
        onClick={onPause}
        disabled={!isRunning}
      >
        Pause
      </button>

      <button
        className="reset-btn"
        onClick={onReset}
      >
        Reset
      </button>
    </div>
  );
}