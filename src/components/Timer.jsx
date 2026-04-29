import { useEffect, useState } from 'react';

export default function Timer({ duration, onTimeUp, paused }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);

  useEffect(() => {
    if (paused) return;
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timeLeft, paused]);

  const pct = (timeLeft / duration) * 100;

  let color = '#4a8c42';
  if (pct <= 50) color = '#e8c97a';
  if (pct <= 25) color = '#c0392b';

  return (
    <div className="timer-bar-wrapper">
      <div
        className="timer-bar"
        style={{
          width: `${pct}%`,
          backgroundColor: color,
        }}
      />
    </div>
  );
}