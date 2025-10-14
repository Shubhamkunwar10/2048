import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import GameBoard from "../components/GameBoard";
import { useGameLogic } from "../hooks/useGameLogic";

// Init Homepage component
// It sets up a warm, inviting background and centers the main title.
const HomePage = () => {
  const { board, move, initBoard } = useGameLogic();

  const { t } = useTranslation();
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        const dir = e.key.replace("Arrow", "").toLowerCase() as
          | "up"
          | "down"
          | "left"
          | "right";
        move(dir);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [board]);

  return (
    // Use min-h-screen, flex, and centering utilities to make it full-page and responsive
    <div className="min-h-screen bg-amber-50 dark:bg-amber-950 flex items-center justify-center p-4">
      <div className="text-center">
        {/* The main title for the game */}
        <h1 className="text-8xl font-black text-amber-900 dark:text-amber-200 tracking-tighter mb-8 sm:text-9xl">
          {t("title")}
        </h1>

        {/* Placeholder for where the actual game board will be rendered */}
        <div className="mt-8 w-full mx-auto p-4 bg-amber-200/70 dark:bg-amber-800/70 border-4 border-amber-300 dark:border-amber-700 rounded-xl shadow-2xl shadow-amber-300/50 dark:shadow-amber-900/50">
          <p className="text-lg text-amber-800 dark:text-amber-200 font-semibold">
            {t("gameBoardPlaceholder")}
          </p>
          {board.length === 0 ||
          board.every((row) => row.every((cell) => cell === 0)) ? (
            <button
              className="px-6 py-2 bg-amber-500 dark:bg-amber-700 text-white rounded-lg hover:bg-amber-600 dark:hover:bg-amber-800"
              onClick={initBoard}
            >
              {t("startGame")}
            </button>
          ) : (
            <GameBoard board={board} />
          )}
        </div>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 font-medium">
          {t("playInstructions")}
        </p>
      </div>
    </div>
  );
};

export default HomePage;
