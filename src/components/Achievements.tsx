import React from 'react';

interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

interface AchievementsProps {
  isOpen: boolean;
  onClose: () => void;
  currentScore: number;
}

const ACHIEVEMENTS_KEY = '2048-achievements';

export const Achievements = ({ isOpen, onClose, currentScore }: AchievementsProps) => {
  const [achievements, setAchievements] = React.useState<Achievement[]>(() => {
    const saved = localStorage.getItem(ACHIEVEMENTS_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: 'first_game',
        name: '初次尝试',
        description: '完成你的第一次游戏',
        icon: '🎮',
        unlocked: false
      },
      {
        id: 'reach_2048',
        name: '2048大师',
        description: '合成2048方块',
        icon: '🏆',
        unlocked: false
      },
      {
        id: 'high_score',
        name: '高分达人',
        description: '达到5000分',
        icon: '⭐',
        unlocked: false
      },
      {
        id: 'perfect_1024',
        name: '完美1024',
        description: '合成1024方块',
        icon: '💎',
        unlocked: false
      },
      {
        id: 'speed_demon',
        name: '速度之王',
        description: '在30秒内合成512',
        icon: '⚡',
        unlocked: false
      },
      {
        id: 'centurion',
        name: '百局玩家',
        description: '完成100局游戏',
        icon: '👑',
        unlocked: false
      }
    ];
  });

  React.useEffect(() => {
    const updated = achievements.map(achievement => {
      if (achievement.unlocked) return achievement;
      
      const now = new Date().toLocaleString('zh-CN');
      
      switch (achievement.id) {
        case 'high_score':
          if (currentScore >= 5000) {
            return { ...achievement, unlocked: true, unlockedAt: now };
          }
          break;
        default:
          break;
      }
      return achievement;
    });

    const hasChanges = updated.some((a, i) => a.unlocked !== achievements[i].unlocked);
    if (hasChanges) {
      setAchievements(updated);
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(updated));
    }
  }, [currentScore, achievements]);

  if (!isOpen) return null;

  const unlockedCount = achievements.filter(a => a.unlocked).length;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content achievements-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">🏅 成就系统</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="achievements-stats">
          <span className="stats-text">已解锁: {unlockedCount} / {achievements.length}</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id} 
              className={`achievement-card ${achievement.unlocked ? 'unlocked' : 'locked'}`}
            >
              <div className="achievement-icon">
                {achievement.unlocked ? achievement.icon : '🔒'}
              </div>
              <div className="achievement-info">
                <h3 className="achievement-name">{achievement.name}</h3>
                <p className="achievement-desc">{achievement.description}</p>
                {achievement.unlocked && achievement.unlockedAt && (
                  <span className="unlocked-date">{achievement.unlockedAt}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
