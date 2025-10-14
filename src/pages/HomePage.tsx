import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import GameBoard from "../components/GameBoard";
import { useGameLogic } from "../hooks/useGameLogic";

// Homepage component
const HomePage = () => {
  const { board, move, initBoard, score, highScore, isEmptyBoard, gameOver } =
    useGameLogic();

  const { t } = useTranslation();
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        if (isEmptyBoard) {
          // If the board is empty, start a new game
          initBoard();
        } else {
          // Otherwise, perform the move
          const dir = e.key.replace("Arrow", "").toLowerCase() as
            | "up"
            | "down"
            | "left"
            | "right";
          move(dir);
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [board, move]);

  return (
    <div className="min-h-screen bg-amber-50 dark:bg-amber-950 flex items-center justify-center p-4">
      <div className="text-center">
        {/* The main title for the game */}
        <h1 className="text-6xl font-black text-amber-900 dark:text-amber-200 tracking-tighter mb-8 md:text-8xl">
          {t("title")}
        </h1>

        <div className="flex flex-row items-center justify-center gap-6">
          <div className="flex justify-center gap-2 mt-6">
            <div className="bg-amber-300/70 dark:bg-amber-700/70 px-4 py-2 rounded-lg shadow-md">
              <p className="text-sm text-amber-900 dark:text-amber-200 font-semibold">
                Score
              </p>
              <p className="text-2xl font-bold text-amber-900 dark:text-amber-200">
                {score}
              </p>
            </div>
            <div className="bg-amber-300/70 dark:bg-amber-700/70 px-4 py-2 rounded-lg shadow-md">
              <p className="text-sm text-amber-900 dark:text-amber-200 font-semibold">
                High Score
              </p>
              <p className="text-2xl font-bold text-amber-900 dark:text-amber-200">
                {highScore}
              </p>
            </div>
          </div>
          {!isEmptyBoard && (
            <button
              className="px-6 py-2 bg-amber-500 dark:bg-amber-700 text-white rounded-lg hover:bg-amber-600 dark:hover:bg-amber-800"
              onClick={initBoard}
            >
              {t("restart")}
            </button>
          )}
        </div>

        {/* Placeholder for where the actual game board will be rendered */}
        <div className="mt-8 w-full mx-auto p-4 bg-amber-200/70 dark:bg-amber-800/70 border-4 border-amber-300 dark:border-amber-700 rounded-xl shadow-2xl shadow-amber-300/50 dark:shadow-amber-900/50 ">
          {!isEmptyBoard && <GameBoard board={board} />}
          {isEmptyBoard && (
            <button
              className="px-6 py-2 bg-amber-500 dark:bg-amber-700 text-white rounded-lg hover:bg-amber-600 dark:hover:bg-amber-800"
              onClick={initBoard}
            >
              {t("startGame")}
            </button>
          )}

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center rounded-xl z-20">
              <p className="text-4xl font-bold text-white mb-4">
                {t("gameOver")}
              </p>
              <p className="text-xl text-white mb-6">
                {t("yourScore")}: {score}
              </p>
              <button
                className="px-6 py-3 bg-amber-500 dark:bg-amber-700 text-white rounded-lg hover:bg-amber-600 dark:hover:bg-amber-800"
                onClick={initBoard}
              >
                {t("restart")}
              </button>
            </div>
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
