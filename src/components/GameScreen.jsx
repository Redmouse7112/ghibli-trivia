import { useState, useEffect } from 'react';
import Question from './Question';
import Timer from './Timer';
import { generateQuestions } from '../utils/questionGenerator';
import TotoroSVG from './TotoroSVG';
import RobotSVG from './RobotSVG';

const DIFFICULTY_TIME = {
  'Fácil': 20,
  'Medio': 12,
  'Difícil': 6,
};

const TOTORO_TIPS = [
  '🌿 Tomá tu tiempo...',
  '🍃 Confía en tu instinto',
  '🌱 ¡Vos podés!',
  '🎋 Pensalo bien...',
  '🌸 ¡Casi llegás!',
];

function TotoroGuide({ message }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      left: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem',
      zIndex: 10,
      animation: 'reactionPop 0.4s ease',
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'rgba(13,17,23,0.85)',
        border: '1px solid rgba(201,168,76,0.3)',
        borderRadius: '12px',
        padding: '0.5rem 0.9rem',
        fontSize: '0.8rem',
        color: 'var(--gold)',
        fontFamily: 'Cinzel, serif',
        backdropFilter: 'blur(8px)',
        maxWidth: '160px',
        textAlign: 'center',
        lineHeight: 1.4,
      }}>
        {message}
      </div>
      <img
        src="/totoro.png"
        alt="Totoro"
        width={90}
        style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.6))' }}
      />
    </div>
  );
}

function RobotAlert({ message }) {
  if (!message) return null;
  return (
    <div style={{
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '0.5rem',
      zIndex: 10,
      animation: 'reactionPop 0.4s ease',
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'rgba(13,17,23,0.85)',
        border: '1px solid rgba(192,57,43,0.4)',
        borderRadius: '12px',
        padding: '0.5rem 0.9rem',
        fontSize: '0.8rem',
        color: '#ff8070',
        fontFamily: 'Cinzel, serif',
        backdropFilter: 'blur(8px)',
        maxWidth: '160px',
        textAlign: 'center',
        lineHeight: 1.4,
      }}>
        {message}
      </div>
      <img
        src="/robot.png"
        alt="Robot Soldado"
        width={90}
        style={{ filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.6))' }}
      />
    </div>
  );
}
export default function GameScreen({ films, people, difficulty, mode, onFinish }) {
  const isSuddenDeath = mode === 'Sudden Death';
  const timeLimit = DIFFICULTY_TIME[difficulty];

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [x2Active, setX2Active] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [timerKey, setTimerKey] = useState(0);
  const [dead, setDead] = useState(false);
  const [totoroMsg, setTotoroMsg] = useState('');
  const [robotMsg, setRobotMsg] = useState('');

  useEffect(() => {
    const q = generateQuestions(films, people, 10, isSuddenDeath);
    setQuestions(q);
    // Totoro saluda al inicio
    setTotoroMsg('🌿 ¡Buena suerte!');
    setTimeout(() => setTotoroMsg(''), 3000);
  }, []);

  // Totoro da un tip aleatorio cada nueva pregunta
  useEffect(() => {
    if (questions.length === 0) return;
    const tip = TOTORO_TIPS[Math.floor(Math.random() * TOTORO_TIPS.length)];
    setTotoroMsg(tip);
    const t = setTimeout(() => setTotoroMsg(''), 3000);
    return () => clearTimeout(t);
  }, [current]);

  if (questions.length === 0) return null;

  const question = questions[current];
  const isLast = !isSuddenDeath && current === questions.length - 1;

  function handleAnswer(selected) {
    setTimerPaused(true);
    setAnswered(selected);

    const isCorrect = selected === question.correct;

    if (isCorrect) {
      const points = x2Active ? 2 : 1;
      setScore(prev => prev + points);
      const newStreak = streak + 1;
      setStreak(newStreak);
      setMaxStreak(prev => Math.max(prev, newStreak));
      if (newStreak >= 3) setX2Active(true);

      // Totoro celebra
      setTotoroMsg(newStreak >= 3 ? '🔥 ¡En racha!' : '✅ ¡Correcto!');
      setRobotMsg('');
      setTimeout(() => setTotoroMsg(''), 3000);
    } else {
      setStreak(0);
      setX2Active(false);
      if (isSuddenDeath) setDead(true);

      // Robot alerta
      setRobotMsg('❌ ¡Incorrecto!');
      setTotoroMsg('');
      setTimeout(() => setRobotMsg(''), 3000);
    }
  }

  function handleTimeUp() {
    if (answered) return;
    setAnswered('__timeout__');
    setTimerPaused(true);
    setStreak(0);
    setX2Active(false);
    if (isSuddenDeath) setDead(true);

    // Robot alerta tiempo
    setRobotMsg('⏰ ¡Tiempo agotado!');
    setTotoroMsg('');
    setTimeout(() => setRobotMsg(''), 3000);
  }

  function handleNext() {
    if (isSuddenDeath) {
      if (dead) {
        onFinish({ score, maxStreak, total: current + 1, isSuddenDeath });
        return;
      }
      if (current === questions.length - 1) {
        const more = generateQuestions(films, people, 20, true);
        setQuestions(prev => [...prev, ...more]);
      }
    } else {
      if (isLast) {
        onFinish({ score, maxStreak, total: questions.length, isSuddenDeath });
        return;
      }
    }

    setCurrent(prev => prev + 1);
    setAnswered(null);
    setTimerPaused(false);
    setTimerKey(prev => prev + 1);
    setRobotMsg('');
  }

  return (
    <div className="game-screen">

      {isSuddenDeath && (
        <div className="sudden-death-banner">
          💀 SUDDEN DEATH — Pregunta #{current + 1}
        </div>
      )}

      <div className="game-header">
        <span className="game-progress">
          {isSuddenDeath
            ? `Racha: ${streak}`
            : `Pregunta ${current + 1} / ${questions.length}`}
        </span>

        {streak >= 3 && (
          <span className={`streak-badge ${x2Active ? 'x2-badge' : ''}`}>
            🔥 {streak} racha {x2Active ? '✕2' : ''}
          </span>
        )}

        <span className="game-score">
          Puntaje: <span>{score}</span>
        </span>
      </div>

      <Timer
        key={timerKey}
        duration={timeLimit}
        onTimeUp={handleTimeUp}
        paused={timerPaused}
      />

      <Question
        question={question}
        onAnswer={handleAnswer}
        answered={answered}
        correctAnswer={question.correct}
      />

      {answered && (
        <div style={{
          width: '100%',
          maxWidth: '680px',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button className="btn-next" onClick={handleNext}>
            {isSuddenDeath && dead
              ? 'Ver resultado →'
              : isLast
              ? 'Ver resultado →'
              : 'Siguiente →'}
          </button>
        </div>
      )}

      <TotoroGuide message={totoroMsg} />
      <RobotAlert message={robotMsg} />

    </div>
  );
}