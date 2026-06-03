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
          <h2 className="modal-title"> 个人简历</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="resume-content">
          <div className="resume-section header-section">
            <div className="avatar">
              <span className="avatar-icon">👨‍💻</span>
            </div>
            <div className="name-title">
              <h1 className="resume-name">张奕奇</h1>
              <p className="resume-title">在读 | 计算机软件测试员</p>
              <p className="contact-line">📱 15559063333 | 📧 2598787887@qq.com</p>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">📚 教育经历</h3>
            <div className="education-item">
              <h4>福州软件职业技术学院</h4>
              <p className="school">人工智能技术应用 | 大专 | 全日制</p>
              <p className="period">2024-09 ~ 2027-07</p>
              <p className="location">智能产业学院 | 福建省福州市</p>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">💻 专业技能</h3>
            
            <h4 className="sub-title">AI 建模与数据处理</h4>
            <ul className="skill-list">
              <li>熟练使用 Python、Pandas、NumPy 完成数据集清洗与预处理</li>
              <li>独立完成 5 个机器学习实战项目，累计处理结构化、文本类数据超 8 万条</li>
              <li>运用 Scikit-learn 搭建分类、回归模型，分类准确率提升 16%</li>
              <li>基于 PaddleNLP 完成文本情感分类任务，搭建 TextCNN 神经网络，模型验证集准确率达 87%</li>
              <li>使用 Matplotlib、Seaborn 实现数据可视化，输出 20+ 份数据分析图表</li>
            </ul>

            <h4 className="sub-title">项目协作与工程落地</h4>
            <ul className="skill-list">
              <li>组队参与 2 项课程 AI 实训项目，负责数据处理与模型调试模块</li>
              <li>15 天快速上手飞桨框架基础用法，独立完成小型图像识别 Demo 开发</li>
              <li>能够独立排查数据集异常、模型过拟合、代码报错等常见问题，优化项目代码冗余，缩减单次训练耗时约 22%</li>
              <li>熟练编写项目需求说明、实验报告，累计撰写 AI 相关实训文档 15 篇</li>
            </ul>
          </div>

          <div className="resume-section">
            <h3 className="section-title"> 项目经历</h3>
            <div className="project-item">
              <h4>人脸识别系统</h4>
              <p className="project-role">后端开发</p>
              <ul className="project-list">
                <li>依托 Python+OpenCV+PaddlePaddle 搭建人脸识别系统，负责人脸检测、特征提取算法落地，选用 MTCNN 做人脸关键点定位，ArcFace 实现人脸特征向量比对</li>
                <li>整理自建人脸数据集，完成 1200+ 张人脸图片裁剪、灰度化、归一化预处理，划分训练集/测试集，模型人脸识别准确率达到 94.2%</li>
                <li>将训练好的算法模型封装 Flask 后端 API，实现在线识别接口开发，单张图片识别耗时缩短 28%</li>
                <li>协同 3 人项目小组完成联调，针对光线昏暗、侧脸遮挡等异常样本迭代 3 轮算法优化</li>
              </ul>
            </div>

            <div className="project-item">
              <h4>2048 游戏复刻项目</h4>
              <p className="project-role">前端开发</p>
              <ul className="project-list">
                <li>使用 React + TypeScript + Vite 构建经典 2048 游戏</li>
                <li>实现排行榜、成就系统、分享功能等完整特性</li>
                <li>支持键盘、触屏、鼠标多种操作方式</li>
                <li>响应式设计，适配桌面端和移动端</li>
              </ul>
            </div>
          </div>

          <div className="resume-section">
            <h3 className="section-title">🔗 相关链接</h3>
            <div className="contact-info">
              <p> GitHub: <a href="https://github.com/Dgrrea" target="_blank" rel="noopener noreferrer">github.com/Dgrrea</a></p>
              <p> 2048 游戏: <a href="https://dgrrea.github.io/2048-game/" target="_blank" rel="noopener noreferrer">dgrrea.github.io/2048-game</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
