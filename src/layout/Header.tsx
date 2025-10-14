import React from "react";
import ThemeToggle from "../components/ThemeToggle";
import LanguageDropdown from "../components/languageSelector";
import { useTranslation } from "react-i18next";

interface HeaderProps {}

const Header: React.FC<HeaderProps> = () => {
  const { t } = useTranslation();

  return (
    <div className="flex items-center justify-between w-full max-w-md p-4">
      <h1 className="text-2xl font-extrabold text-amber-900 dark:text-amber-200 tracking-tight">
        {t("title")}
      </h1>
      <div className="fixed right-4 top-0 flex items-center gap-3 p-4">
        <LanguageDropdown />
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Header;
