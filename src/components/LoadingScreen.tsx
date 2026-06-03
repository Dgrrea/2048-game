interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  if (!isLoading) return null;

  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="game-logo">
          <span className="logo-icon">🎮</span>
          <span className="logo-text">2048</span>
        </div>
        
        <div className="loading-bar-container">
          <div className="loading-bar">
            <div className="loading-progress" />
          </div>
          <span className="loading-text">加载中...</span>
        </div>

        <div className="loading-animation">
          <div className="tile tile-2" />
          <div className="tile tile-4" />
          <div className="tile tile-8" />
          <div className="tile tile-16" />
        </div>
      </div>
    </div>
  );
};
