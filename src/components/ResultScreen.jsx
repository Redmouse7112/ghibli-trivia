import { useState, useEffect } from 'react';
import { saveScore } from './Leaderboard';

function getMessage(score, total) {
  const pct = score / total;
  if (pct <= 0.4) return { totoro: '😢', text: '¿Viste aunque sea El Viaje de Chihiro...?' };
  if (pct <= 0.7) return { totoro: '😊', text: '¡Nada mal, fan casual!' };
  return { totoro: '🎉', text: '¡Eres un maestro Ghibli!' };
}

function Confetti({ count = 30 }) {
  const pieces = Array.from({ length: count }, (_, i) => ({
    id: i,
    emoji: ['🍃', '🌿', '⭐', '✨', '🌸', '🍂'][Math.floor(Math.random() * 6)],
    left: `${Math.random() * 100}%`,
    duration: `${2 + Math.random() * 3}s`,
    size: `${1 + Math.random() * 1.5}rem`,
    delay: `${Math.random() * 2}s`,
  }));

  return (
    <>
      {pieces.map(p => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            '--left': p.left,
            '--duration': p.duration,
            '--size': p.size,
            animationDelay: p.delay,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </>
  );
}

export default function ResultScreen({
  score, maxStreak, total, isSuddenDeath, difficulty, mode, onPlayAgain
}) {
  const [name, setName] = useState('');
  const [saved, setSaved] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const { totoro, text } = isSuddenDeath
    ? { totoro: '💀', text: `¡Sobreviviste ${total} preguntas!` }
    : getMessage(score, total);

  const isGreat = !isSuddenDeath && score / total > 0.7;

  useEffect(() => {
    if (isGreat || (isSuddenDeath && maxStreak >= 5)) {
      setShowConfetti(true);
      const t = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(t);
    }
  }, []);

  function handleSave() {
    if (!name.trim()) return;
    saveScore(name.trim(), score, mode, difficulty);
    setSaved(true);
  }

  return (
    <div className="result-screen">
      {showConfetti && <Confetti count={35} />}

      <div className="result-totoro" style={{ fontSize: '6rem', animation: 'float 3s ease-in-out infinite' }}>
        {totoro}
      </div>

      <h2>{isSuddenDeath ? '💀 SUDDEN DEATH TERMINADO' : '✨ JUEGO TERMINADO'}</h2>

      {isSuddenDeath ? (
        <>
          <div className="result-score">🔥 {maxStreak}</div>
          <p className="result-message">Racha máxima conseguida</p>
          <p className="result-message" style={{ fontSize: '0.95rem', opacity: 0.7 }}>
            {text}
          </p>
          <p className="result-streak">Puntaje acumulado: {score} pts</p>
        </>
      ) : (
        <>
          <div className="result-score">{score} / {total}</div>
          <p className="result-message">{text}</p>
          {maxStreak >= 3 && (
            <p className="result-streak">🔥 Mejor racha: {maxStreak} consecutivas</p>
          )}
        </>
      )}

      {!saved ? (
        <div className="name-input-wrapper">
          <label>GUARDÁ TU PUNTAJE</label>
          <input
            type="text"
            placeholder="Tu nombre"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSave()}
            maxLength={20}
          />
          <button className="btn-save" onClick={handleSave}>
            Guardar 💾
          </button>
        </div>
      ) : (
        <p style={{
          color: 'var(--gold)',
          fontFamily: 'Cinzel, serif',
          letterSpacing: '2px',
          fontSize: '0.9rem'
        }}>
          ✅ ¡Puntaje guardado!
        </p>
      )}

      <button className="btn-play-again" onClick={onPlayAgain}>
        ↺ JUGAR DE NUEVO
      </button>

      <p style={{
        opacity: 0.3,
        fontSize: '0.75rem',
        fontFamily: 'Cinzel, serif',
        letterSpacing: '2px',
        marginTop: '1rem'
      }}>
        STUDIO GHIBLI TRIVIA
      </p>
    </div>
  );
}