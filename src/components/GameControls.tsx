interface GameControlsProps {
  isPaused: boolean;
  difficulty: 'easy' | 'normal' | 'hard';
  onRestart: () => void;
  onTogglePause: () => void;
  onDifficultyChange: (difficulty: 'easy' | 'normal' | 'hard') => void;
  onShowLeaderboard: () => void;
  onShowAchievements: () => void;
  onShowShare: () => void;
}

export const GameControls = ({
  isPaused,
  difficulty,
  onRestart,
  onTogglePause,
  onDifficultyChange,
  onShowLeaderboard,
  onShowAchievements,
  onShowShare
}: GameControlsProps) => {
  const difficulties = [
    { value: 'easy', label: '简单' },
    { value: 'normal', label: '普通' },
    { value: 'hard', label: '困难' }
  ];

  return (
    <div className="game-controls">
      <div className="control-group">
        <button className="control-btn restart" onClick={onRestart}>
          <span className="btn-icon">🔄</span>
          <span className="btn-text">重新开始</span>
        </button>
        <button className={`control-btn pause ${isPaused ? 'active' : ''}`} onClick={onTogglePause}>
          <span className="btn-icon">{isPaused ? '▶️' : '⏸️'}</span>
          <span className="btn-text">{isPaused ? '继续' : '暂停'}</span>
        </button>
      </div>
      
      <div className="difficulty-selector">
        <span className="difficulty-label">难度:</span>
        <div className="difficulty-options">
          {difficulties.map(({ value, label }) => (
            <button
              key={value}
              className={`difficulty-btn ${difficulty === value ? 'active' : ''}`}
              onClick={() => onDifficultyChange(value as 'easy' | 'normal' | 'hard')}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="action-buttons">
        <button className="action-btn" onClick={onShowLeaderboard} title="排行榜">
          🏆
        </button>
        <button className="action-btn" onClick={onShowAchievements} title="成就">
          🏅
        </button>
        <button className="action-btn" onClick={onShowShare} title="分享">
          📤
        </button>
      </div>
    </div>
  );
};
