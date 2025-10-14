import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 p-3 bg-amber-200 dark:bg-amber-800 rounded-full shadow-md hover:scale-105 transition-transform"
      title="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="text-amber-700 w-5 h-5" />
      ) : (
        <Sun className="text-amber-200 w-5 h-5" />
      )}
    </button>
  );
};

export default ThemeToggle;
