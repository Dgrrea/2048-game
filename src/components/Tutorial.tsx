interface TutorialProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Tutorial = ({ isOpen, onClose }: TutorialProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content tutorial-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">🎯 游戏说明</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="tutorial-content">
          <div className="tutorial-section">
            <h3>🎮 游戏目标</h3>
            <p>通过滑动合并相同数字的方块，最终合成2048方块即可获胜！</p>
          </div>

          <div className="tutorial-section">
            <h3>⌨️ 操作方式</h3>
            <ul>
              <li><strong>键盘:</strong> 使用方向键 ↑↓←→ 或 WASD</li>
              <li><strong>触屏:</strong> 在游戏区域滑动手指</li>
              <li><strong>鼠标:</strong> 使用鼠标滚轮上下滑动</li>
              <li><strong>暂停:</strong> 按 ESC 键或点击暂停按钮</li>
            </ul>
          </div>

          <div className="tutorial-section">
            <h3>📊 计分规则</h3>
            <p>每次合并方块，得分会增加合并后的数值。例如：两个2合并成4，得4分。</p>
          </div>

          <div className="tutorial-section">
            <h3>💡 游戏技巧</h3>
            <ul>
              <li>保持最大数字在角落</li>
              <li>保持数字按顺序排列</li>
              <li>不要频繁上下移动</li>
              <li>注意小数字的位置</li>
            </ul>
          </div>
        </div>

        <div className="modal-footer">
          <label className="checkbox-label">
            <input 
              type="checkbox" 
              defaultChecked 
              onChange={(e) => {
                if (!e.target.checked) {
                  localStorage.removeItem('2048-tutorial-hidden');
                }
              }}
            />
            <span>不再显示此提示</span>
          </label>
          <button className="close-btn-primary" onClick={onClose}>
            开始游戏 🎮
          </button>
        </div>
      </div>
    </div>
  );
};
