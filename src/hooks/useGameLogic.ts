import { useState } from "react";

const GRID_SIZE = 4;

export const useGameLogic = () => {
  const [board, setBoard] = useState<number[][]>([[16, 2, 4, 8]]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem("highScore") || 0);
  });
  const isEmptyBoard =
    board.length === 0 || board.every((row) => row.every((cell) => cell === 0));

  const initBoard = () => {
    const newBoard = Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(0));
    addRandomTile(newBoard);
    addRandomTile(newBoard);
    setBoard(newBoard);
    setScore(0);
  };

  const addRandomTile = (board: number[][]) => {
    const emptyCells: [number, number][] = [];
    board.forEach((row, i) =>
      row.forEach((cell, j) => {
        if (cell === 0) emptyCells.push([i, j]);
      })
    );
    if (emptyCells.length > 0) {
      const [i, j] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
      board[i][j] = Math.random() < 0.9 ? 2 : 4;
    }
  };

  // handle move logic (basic demo — expand later)
  const move = (direction: "up" | "down" | "left" | "right") => {
    console.log("Move:", direction);

    // @dev Just a placeholder logic for increment score randomly
    const pointsGained = Math.floor(Math.random() * 10 + 1);
    const newScore = score + pointsGained;
    setScore(newScore);

    if (newScore > highScore) {
      setHighScore(newScore);
      localStorage.setItem("highScore", String(newScore));
    }
  };

  return { board, move, initBoard, score, highScore, isEmptyBoard };
};
