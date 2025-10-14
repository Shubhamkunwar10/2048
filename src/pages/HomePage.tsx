import React from "react";
import { useTranslation } from "react-i18next";

// Init Homepage component
// It sets up a warm, inviting background and centers the main title.
const HomePage = () => {
  const { t } = useTranslation();

  return (
    // Use min-h-screen, flex, and centering utilities to make it full-page and responsive
    <div className="min-h-screen bg-amber-50 dark:bg-amber-950 flex items-center justify-center p-4">
      <div className="text-center">
        {/* The main title for the game */}
        <h1 className="text-8xl font-black text-amber-900 dark:text-amber-200 tracking-tighter mb-8 sm:text-9xl">
          {t("title")}
        </h1>

        {/* Placeholder for where the actual game board will be rendered */}
        <div className="mt-8 w-full max-w-sm mx-auto p-4 bg-amber-200/70 dark:bg-amber-800/70 border-4 border-amber-300 dark:border-amber-700 rounded-xl shadow-2xl shadow-amber-300/50 dark:shadow-amber-900/50">
          <p className="text-lg text-amber-800 dark:text-amber-200 font-semibold">
            {t("gameBoardPlaceholder")}
          </p>
          <p className="text-sm text-amber-700 dark:text-amber-300 mt-2">
            {t("gridInfo")}
          </p>
        </div>

        <p className="mt-8 text-sm text-gray-500 dark:text-gray-400 font-medium">
          {t("playInstructions")}
        </p>
      </div>
    </div>
  );
};

export default HomePage;
