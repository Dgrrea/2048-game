import React from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  score: number;
  bestScore: number;
}

export const ShareModal = ({ isOpen, onClose, score, bestScore }: ShareModalProps) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    const shareText = `🎮 2048游戏 - 我刚刚获得了 ${score} 分！最高分: ${bestScore} 分\n来挑战我吧！`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content share-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">📤 分享成绩</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="share-content">
          <div className="score-display">
            <div className="current-score">
              <span className="label">当前分数</span>
              <span className="value">{score}</span>
            </div>
            <div className="best-score">
              <span className="label">最高分</span>
              <span className="value">{bestScore}</span>
            </div>
          </div>

          <div className="share-options">
            <button 
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={handleCopy}
            >
              {copied ? (
                <>
                  <span className="btn-icon">✓</span>
                  <span className="btn-text">已复制到剪贴板</span>
                </>
              ) : (
                <>
                  <span className="btn-icon">📋</span>
                  <span className="btn-text">复制分享文本</span>
                </>
              )}
            </button>

            <div className="share-preview">
              <p>分享内容预览:</p>
              <p className="preview-text">🎮 2048游戏 - 我刚刚获得了 {score} 分！最高分: {bestScore} 分</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
