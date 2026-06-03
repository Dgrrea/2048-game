import { useState, useEffect } from 'react';
import { useGame } from './hooks/useGame';
import { GameBoard } from './components/GameBoard';
import { ScoreBoard } from './components/ScoreBoard';
import { GameControls } from './components/GameControls';
import { Leaderboard } from './components/Leaderboard';
import { Achievements } from './components/Achievements';
import { ShareModal } from './components/ShareModal';
import { Tutorial } from './components/Tutorial';
import { GameOverModal } from './components/GameOverModal';
import { LoadingScreen } from './components/LoadingScreen';
import { Resume } from './components/Resume';
import './App.css';

function App() {
  const {
    gameState,
    isPaused,
    showTutorial,
    difficulty,
    moveHandler,
    restart,
    togglePause,
    toggleTutorial,
    setDifficulty
  } = useGame();

  const [isLoading, setIsLoading] = useState(true);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showResume, setShowResume] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleGameOver = () => {
    const LEADERBOARD_KEY = '2048-leaderboard';
    const saved = localStorage.getItem(LEADERBOARD_KEY);
    const entries = saved ? JSON.parse(saved) : [];
    
    const playerName = prompt('游戏结束！请输入你的昵称：') || '匿名玩家';
    
    const newEntry = {
      id: Date.now().toString(),
      name: playerName,
      score: gameState.score,
      date: new Date().toLocaleDateString('zh-CN'),
      difficulty
    };

    const updatedEntries = [...entries, newEntry].sort((a, b) => b.score - a.score);
    localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(updatedEntries));
  };

  useEffect(() => {
    if (gameState.isGameOver) {
      handleGameOver();
    }
  }, [gameState.isGameOver, gameState.score, difficulty]);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      
      <div className={`game-container ${isLoading ? 'hidden' : 'visible'}`}>
        <header className="game-header">
          <div className="header-content">
            <h1 className="game-title">
              <span className="title-icon">🎮</span>
              <span className="title-text">2048</span>
            </h1>
            <ScoreBoard 
              score={gameState.score} 
              bestScore={gameState.bestScore} 
            />
            <button className="resume-btn" onClick={() => setShowResume(true)}>
              <span className="btn-icon">👤</span>
              <span className="btn-text">简历</span>
            </button>
          </div>
        </header>

        <main className="game-main">
          <GameBoard grid={gameState.grid} onMove={moveHandler} />
          
          {isPaused && !gameState.isGameOver && !gameState.isWin && (
            <div className="pause-overlay">
              <div className="pause-content">
                <span className="pause-icon">⏸️</span>
                <h2>游戏暂停</h2>
                <p>按 ESC 键或点击继续按钮恢复游戏</p>
              </div>
            </div>
          )}
        </main>

        <footer className="game-footer">
          <GameControls
            isPaused={isPaused}
            difficulty={difficulty}
            onRestart={restart}
            onTogglePause={togglePause}
            onDifficultyChange={setDifficulty}
            onShowLeaderboard={() => setShowLeaderboard(true)}
            onShowAchievements={() => setShowAchievements(true)}
            onShowShare={() => setShowShare(true)}
          />
          
          <div className="instructions">
            <p>⌨️ 使用方向键或 WASD 控制 | 📱 触屏滑动 | 按 ESC 暂停</p>
          </div>
        </footer>
      </div>

      <Tutorial isOpen={showTutorial} onClose={toggleTutorial} />
      <Leaderboard isOpen={showLeaderboard} onClose={() => setShowLeaderboard(false)} />
      <Achievements 
        isOpen={showAchievements} 
        onClose={() => setShowAchievements(false)}
        currentScore={gameState.score}
      />
      <ShareModal 
        isOpen={showShare} 
        onClose={() => setShowShare(false)}
        score={gameState.score}
        bestScore={gameState.bestScore}
      />
      <GameOverModal
        isOpen={gameState.isGameOver || gameState.isWin}
        isWin={gameState.isWin}
        score={gameState.score}
        onRestart={restart}
        onClose={restart}
      />
      <Resume isOpen={showResume} onClose={() => setShowResume(false)} />
    </>
  );
}

export default App;
