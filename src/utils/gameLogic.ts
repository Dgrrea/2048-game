export type Grid = (number | null)[][]
export type Direction = 'up' | 'down' | 'left' | 'right'

export interface GameState {
  grid: Grid
  score: number
  bestScore: number
  isGameOver: boolean
  isWin: boolean
}

const GRID_SIZE = 4

export const createEmptyGrid = (): Grid => {
  return Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null))
}

const getEmptyCells = (grid: Grid): { row: number; col: number }[] => {
  const emptyCells: { row: number; col: number }[] = []
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === null) {
        emptyCells.push({ row, col })
      }
    }
  }
  return emptyCells
}

export const addRandomTile = (grid: Grid): Grid => {
  const emptyCells = getEmptyCells(grid)
  if (emptyCells.length === 0) return grid
  
  const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
  const newGrid = grid.map(row => [...row])
  newGrid[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4
  return newGrid
}

const transpose = (grid: Grid): Grid => {
  return grid[0].map((_, colIndex) => grid.map(row => row[colIndex]))
}

const mergeLine = (line: (number | null)[]): { newLine: (number | null)[]; score: number } => {
  const filtered = line.filter(cell => cell !== null) as number[]
  const newLine: (number | null)[] = []
  let score = 0
  let i = 0
  
  while (i < filtered.length) {
    if (i + 1 < filtered.length && filtered[i] === filtered[i + 1]) {
      const merged = filtered[i] * 2
      newLine.push(merged)
      score += merged
      i += 2
    } else {
      newLine.push(filtered[i])
      i++
    }
  }
  
  while (newLine.length < GRID_SIZE) {
    newLine.push(null)
  }
  
  return { newLine, score }
}

export const move = (grid: Grid, direction: Direction): { newGrid: Grid; score: number; moved: boolean } => {
  let processedGrid = grid
  const originalGrid = grid.map(row => [...row])
  
  switch (direction) {
    case 'left':
      break
    case 'right':
      processedGrid = processedGrid.map(row => [...row].reverse())
      break
    case 'up':
      processedGrid = transpose(processedGrid)
      break
    case 'down':
      processedGrid = transpose(processedGrid).map(row => [...row].reverse())
      break
  }
  
  let totalScore = 0
  const newGrid = processedGrid.map(line => {
    const { newLine, score } = mergeLine(line)
    totalScore += score
    return newLine
  })
  
  switch (direction) {
    case 'left':
      break
    case 'right':
      newGrid.forEach(row => row.reverse())
      break
    case 'up':
      break
    case 'down':
      newGrid.forEach(row => row.reverse())
      break
  }
  
  const finalGrid = direction === 'up' || direction === 'down' ? transpose(newGrid) : newGrid
  
  const moved = JSON.stringify(finalGrid) !== JSON.stringify(originalGrid)
  
  return { newGrid: finalGrid, score: totalScore, moved }
}

export const canMove = (grid: Grid): boolean => {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === null) return true
      if (col < GRID_SIZE - 1 && grid[row][col] === grid[row][col + 1]) return true
      if (row < GRID_SIZE - 1 && grid[row][col] === grid[row + 1][col]) return true
    }
  }
  return false
}

export const hasWon = (grid: Grid): boolean => {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      if (grid[row][col] === 2048) return true
    }
  }
  return false
}

export const initializeGame = (bestScore: number = 0): GameState => {
  let grid = createEmptyGrid()
  grid = addRandomTile(grid)
  grid = addRandomTile(grid)
  return {
    grid,
    score: 0,
    bestScore,
    isGameOver: false,
    isWin: false
  }
}

export const getCellColor = (value: number | null): string => {
  const colors: Record<number, string> = {
    2: '#eee4da',
    4: '#ede0c8',
    8: '#f2b179',
    16: '#f59563',
    32: '#f67c5f',
    64: '#f65e3b',
    128: '#edcf72',
    256: '#edcc61',
    512: '#edc850',
    1024: '#edc53f',
    2048: '#edc22e'
  }
  return value ? colors[value] || '#3c3a32' : '#cdc1b4'
}

export const getTextColor = (value: number | null): string => {
  return value && value <= 4 ? '#776e65' : '#f9f6f2'
}
