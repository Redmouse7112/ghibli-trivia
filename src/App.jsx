import { useState } from 'react';
import { useGhibliData } from './hooks/useGhibliData';
import Starfield from './components/Starfield';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';

export default function App() {
  const { films, people, loading, error, retry } = useGhibliData();

  const [screen, setScreen] = useState('start');
  const [difficulty, setDifficulty] = useState('Medio');
  const [mode, setMode] = useState('Normal');
  const [result, setResult] = useState(null);

  function handlePlay() {
    setScreen('game');
  }

  function handleFinish(resultData) {
    setResult(resultData);
    setScreen('result');
  }

  function handlePlayAgain() {
    setResult(null);
    setScreen('start');
  }

  if (loading) {
    return (
      <>
        <Starfield />
        <div className="loading-screen">
          <div className="totoro-loader">🐾</div>
          <p>Cargando el universo Ghibli...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Starfield />
        <div className="error-screen">
          <span style={{ fontSize: '3rem' }}>🌧️</span>
          <h2>¡Algo salió mal!</h2>
          <p>{error}</p>
          <button className="btn-retry" onClick={retry}>
            🔄 Reintentar
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <Starfield />
      {screen === 'start' && (
        <StartScreen
          onPlay={handlePlay}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          mode={mode}
          setMode={setMode}
        />
      )}
      {screen === 'game' && (
        <GameScreen
          films={films}
          people={people}
          difficulty={difficulty}
          mode={mode}
          onFinish={handleFinish}
        />
      )}
      {screen === 'result' && result && (
        <ResultScreen
          score={result.score}
          maxStreak={result.maxStreak}
          total={result.total}
          isSuddenDeath={result.isSuddenDeath}
          difficulty={difficulty}
          mode={mode}
          onPlayAgain={handlePlayAgain}
        />
      )}
    </>
  );
}