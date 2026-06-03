interface GameOverModalProps {
  isOpen: boolean;
  isWin: boolean;
  score: number;
  onRestart: () => void;
  onClose: () => void;
}

export const GameOverModal = ({ isOpen, isWin, score, onRestart, onClose }: GameOverModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay game-over-overlay" onClick={onClose}>
      <div className="modal-content game-over-modal" onClick={e => e.stopPropagation()}>
        <div className={`modal-header ${isWin ? 'win' : 'lose'}`}>
          <div className="result-icon">{isWin ? '🎉' : '😢'}</div>
          <h2 className="modal-title">{isWin ? '恭喜获胜！' : '游戏结束'}</h2>
        </div>

        <div className="game-over-content">
          <div className="final-score">
            <span className="score-label">最终得分</span>
            <span className="score-value">{score}</span>
          </div>

          {isWin && (
            <div className="win-message">
              <p>你成功合成了2048！</p>
              <p className="encourage">继续挑战更高分数吧！</p>
            </div>
          )}

          {!isWin && (
            <div className="lose-message">
              <p>没有可移动的方块了</p>
              <p className="encourage">再试一次，相信你可以的！</p>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="restart-btn" onClick={onRestart}>
            <span className="btn-icon">🔄</span>
            <span className="btn-text">再来一局</span>
          </button>
        </div>
      </div>
    </div>
  );
};
