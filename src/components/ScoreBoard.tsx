interface ScoreBoardProps {
  score: number;
  bestScore: number;
}

export const ScoreBoard = ({ score, bestScore }: ScoreBoardProps) => {
  return (
    <div className="score-board">
      <div className="score-box">
        <span className="score-label">分数</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="score-box best">
        <span className="score-label">最高分</span>
        <span className="score-value">{bestScore}</span>
      </div>
    </div>
  );
};
