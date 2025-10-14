import { useEffect, useState } from "react";

const GRID_SIZE = 4;

export const useGameLogic = () => {
  const [board, setBoard] = useState<number[][]>([]);

  const initBoard = () => {
    const newBoard = Array(GRID_SIZE)
      .fill(null)
      .map(() => Array(GRID_SIZE).fill(0));
    addRandomTile(newBoard);
    addRandomTile(newBoard);
    setBoard(newBoard);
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
  };

  return { board, move, initBoard };
};
