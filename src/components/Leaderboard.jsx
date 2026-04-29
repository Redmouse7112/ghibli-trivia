const STORAGE_KEY = 'ghibli_leaderboard';

export function getLeaderboard() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

export function saveScore(name, score, mode, difficulty) {
  const board = getLeaderboard();
  board.push({
    name,
    score,
    mode,
    difficulty,
    date: new Date().toLocaleDateString('es-AR'),
  });
  board.sort((a, b) => b.score - a.score);
  const top5 = board.slice(0, 5);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(top5));
}

export default function Leaderboard() {
  const board = getLeaderboard();

  return (
    <div className="leaderboard">
      <h3>🏆 TOP 5</h3>
      {board.length === 0 ? (
        <p className="leaderboard-empty">Aún no hay puntuaciones guardadas.</p>
      ) : (
        <ul className="leaderboard-list">
          {board.map((entry, i) => (
            <li key={i} className="leaderboard-item">
              <span className="rank">#{i + 1}</span>
              <span className="name">{entry.name}</span>
              <span className="score">{entry.score} pts</span>
              <span className="date">{entry.date}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}