import { useRef, useEffect, useState } from 'react';
import { Grid } from '../utils/gameLogic';
import { getCellColor, getTextColor } from '../utils/gameLogic';

interface GameBoardProps {
  grid: Grid;
  onMove: (direction: 'up' | 'down' | 'left' | 'right') => void;
}

export const GameBoard = ({ grid, onMove }: GameBoardProps) => {
  const boardRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    
    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const minSwipeDistance = 50;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      if (Math.abs(deltaX) > minSwipeDistance) {
        onMove(deltaX > 0 ? 'right' : 'left');
      }
    } else {
      if (Math.abs(deltaY) > minSwipeDistance) {
        onMove(deltaY > 0 ? 'down' : 'up');
      }
    }
    
    setTouchStart(null);
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!boardRef.current) return;
      e.preventDefault();
      if (e.deltaY > 0) onMove('down');
      else if (e.deltaY < 0) onMove('up');
    };
    
    const board = boardRef.current;
    if (board) {
      board.addEventListener('wheel', handleWheel, { passive: false });
      return () => board.removeEventListener('wheel', handleWheel);
    }
  }, [onMove]);

  return (
    <div
      ref={boardRef}
      className="game-board"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {row.map((cell, colIndex) => (
            <div
              key={`${rowIndex}-${colIndex}`}
              className="cell"
              style={{
                backgroundColor: getCellColor(cell),
                color: getTextColor(cell)
              }}
            >
              {cell && (
                <span className={`cell-value ${cell >= 1000 ? 'large' : ''}`}>
                  {cell}
                </span>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};
