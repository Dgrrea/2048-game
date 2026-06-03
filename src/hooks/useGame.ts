import { useState, useEffect, useCallback } from 'react';
import { GameState, Direction, initializeGame, move, addRandomTile, canMove, hasWon } from '../utils/gameLogic';
const BEST_SCORE_KEY = '2048-best-score';
export const useGame = () => {
 const [gameState, setGameState] = useState<GameState>(() => {
 const savedBestScore = localStorage.getItem(BEST_SCORE_KEY);
 return initializeGame(savedBestScore ? parseInt(savedBestScore, 10) : 0);
 });
 const [isPaused, setIsPaused] = useState(false);
 const [showTutorial, setShowTutorial] = useState(() => {
 return !localStorage.getItem('2048-tutorial-hidden');
 });
 const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'hard'>('normal');
 const moveHandler = useCallback((direction: Direction) => {
 if (isPaused || gameState.isGameOver || gameState.isWin)
 return;
 const { newGrid, score, moved } = move(gameState.grid, direction);
 if (moved) {
 const newScore = gameState.score + score;
 const newBestScore = Math.max(newScore, gameState.bestScore);
 const gridWithNewTile = addRandomTile(newGrid);
 const isWin = hasWon(gridWithNewTile);
 const isGameOver = !canMove(gridWithNewTile) && !isWin;
 if (newBestScore > gameState.bestScore) {
 localStorage.setItem(BEST_SCORE_KEY, newBestScore.toString());
 }
 setGameState({
 grid: gridWithNewTile,
 score: newScore,
 bestScore: newBestScore,
 isGameOver,
 isWin
 });
 }
 }, [gameState, isPaused]);
 const restart = useCallback(() => {
 const savedBestScore = localStorage.getItem(BEST_SCORE_KEY);
 setGameState(initializeGame(savedBestScore ? parseInt(savedBestScore, 10) : 0));
 setIsPaused(false);
 }, []);
 const togglePause = useCallback(() => {
 setIsPaused(prev => !prev);
 }, []);
 const toggleTutorial = useCallback(() => {
 setShowTutorial(false);
 localStorage.setItem('2048-tutorial-hidden', 'true');
 }, []);
 useEffect(() => {
 const handleKeyDown = (e: KeyboardEvent) => {
 if (showTutorial)
 return;
 switch (e.key) {
 case 'ArrowUp':
 case 'w':
 case 'W':
 e.preventDefault();
 moveHandler('up');
 break;
 case 'ArrowDown':
 case 's':
 case 'S':
 e.preventDefault();
 moveHandler('down');
 break;
 case 'ArrowLeft':
 case 'a':
 case 'A':
 e.preventDefault();
 moveHandler('left');
 break;
 case 'ArrowRight':
 case 'd':
 case 'D':
 e.preventDefault();
 moveHandler('right');
 break;
 case 'Escape':
 togglePause();
 break;
 }
 };
 window.addEventListener('keydown', handleKeyDown);
 return () => window.removeEventListener('keydown', handleKeyDown);
 }, [moveHandler, showTutorial, togglePause]);
 return {
 gameState,
 isPaused,
 showTutorial,
 difficulty,
 moveHandler,
 restart,
 togglePause,
 toggleTutorial,
 setDifficulty
 };
};

