import Leaderboard from './Leaderboard';

export default function StartScreen({ onPlay, difficulty, setDifficulty, mode, setMode }) {
  return (
    <div className="start-screen">
      <div className="start-title">
        <span className="emoji">🌿</span>
        <h1>GHIBLI TRIVIA</h1>
        <p>¿Cuánto sabés del universo Studio Ghibli?</p>
      </div>

      <div className="difficulty-selector">
        <label>DIFICULTAD</label>
        <div className="difficulty-buttons">
          {['Fácil', 'Medio', 'Difícil'].map(d => (
            <button
              key={d}
              className={`diff-btn ${difficulty === d ? 'active' : ''}`}
              onClick={() => setDifficulty(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div className="mode-selector">
        <label>MODO</label>
        <div className="mode-buttons">
          {['Normal', 'Sudden Death'].map(m => (
            <button
              key={m}
              className={`mode-btn ${mode === m ? 'active' : ''}`}
              onClick={() => setMode(m)}
            >
              {m === 'Sudden Death' ? '💀 Sudden Death' : '🎮 Normal'}
            </button>
          ))}
        </div>
      </div>

      <button className="btn-play" onClick={onPlay}>
        ▶ JUGAR
      </button>

      <Leaderboard />
    </div>
  );
}