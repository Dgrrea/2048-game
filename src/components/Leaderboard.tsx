import React from 'react';

interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  date: string;
  difficulty: 'easy' | 'normal' | 'hard';
}

interface LeaderboardProps {
  isOpen: boolean;
  onClose: () => void;
}

const LEADERBOARD_KEY = '2048-leaderboard';

export const Leaderboard = ({ isOpen, onClose }: LeaderboardProps) => {
  const [entries, setEntries] = React.useState<LeaderboardEntry[]>(() => {
    const saved = localStorage.getItem(LEADERBOARD_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = React.useState<'all' | 'easy' | 'normal' | 'hard'>('all');

  const handleClear = () => {
    if (window.confirm('确定清空排行榜吗？')) {
      localStorage.removeItem(LEADERBOARD_KEY);
      setEntries([]);
    }
  };

  const filteredEntries = entries
    .filter(entry => filter === 'all' || entry.difficulty === filter)
    .sort((a, b) => b.score - a.score);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-500';
      case 'normal': return 'text-yellow-500';
      case 'hard': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return '简单';
      case 'normal': return '普通';
      case 'hard': return '困难';
      default: return difficulty;
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content leaderboard-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">🏆 排行榜</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>
        
        <div className="filter-bar">
          {['all', 'easy', 'normal', 'hard'].map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f as 'all' | 'easy' | 'normal' | 'hard')}
            >
              {f === 'all' ? '全部' : getDifficultyLabel(f)}
            </button>
          ))}
        </div>

        <div className="leaderboard-content">
          {filteredEntries.length === 0 ? (
            <div className="empty-state">
              <p>暂无记录</p>
              <p className="empty-hint">开始游戏创造你的记录吧！</p>
            </div>
          ) : (
            <div className="leaderboard-list">
              {filteredEntries.slice(0, 10).map((entry, index) => (
                <div key={entry.id} className={`leaderboard-item ${index < 3 ? `rank-${index + 1}` : ''}`}>
                  <span className="rank">{index + 1}</span>
                  <span className="player-name">{entry.name}</span>
                  <span className="player-score">{entry.score}</span>
                  <span className={`difficulty-tag ${getDifficultyColor(entry.difficulty)}`}>
                    {getDifficultyLabel(entry.difficulty)}
                  </span>
                  <span className="date">{entry.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {entries.length > 0 && (
          <div className="modal-footer">
            <button className="clear-btn" onClick={handleClear}>清空记录</button>
          </div>
        )}
      </div>
    </div>
  );
};
