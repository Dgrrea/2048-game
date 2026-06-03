interface ResumeProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Resume = ({ isOpen, onClose }: ResumeProps) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content resume-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">👤 个人简历</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="resume-content">
          <div className="resume-section header-section">
            <div className="avatar">
              <span className="avatar-icon">👨‍💻</span>
            </div>
            <div className="name-title">
              <h1 className="resume-name">张三</h1>
              <p className="resume-title">前端开发工程师 | 游戏开发者</p>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">📚 教育背景</h3>
            <div className="education-item">
              <h4>计算机科学专业</h4>
              <p className="school">某某大学</p>
              <p className="period">2022 - 2026</p>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">💻 技能专长</h3>
            <div className="skills-grid">
              <span className="skill-tag">React</span>
              <span className="skill-tag">TypeScript</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">HTML5/CSS3</span>
              <span className="skill-tag">Vite</span>
              <span className="skill-tag">Git</span>
              <span className="skill-tag">游戏开发</span>
              <span className="skill-tag">响应式设计</span>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">🎮 项目经验</h3>
            <div className="project-item">
              <h4>2048 游戏复刻项目</h4>
              <p className="project-desc">使用 React + TypeScript + Vite 构建的经典2048游戏，包含排行榜、成就系统、分享功能等完整特性。</p>
              <p className="project-tech">技术栈: React, TypeScript, CSS3</p>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">📞 联系方式</h3>
            <div className="contact-info">
              <p>📧 邮箱: your.email@example.com</p>
              <p>📱 电话: 138-XXXX-XXXX</p>
              <p>🌐 GitHub: <a href="https://github.com/Dgrrea" target="_blank" rel="noopener noreferrer">github.com/Dgrrea</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
