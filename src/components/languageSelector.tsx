import React from "react";
import { useTranslation } from "react-i18next";

const LanguageDropdown: React.FC = () => {
  const { i18n } = useTranslation();

  return (
    <select
      value={i18n.language}
      onChange={(e) => i18n.changeLanguage(e.target.value)}
      className="
        border-2 border-amber-300 dark:border-amber-700 
        bg-amber-100 dark:bg-amber-900 
        text-amber-900 dark:text-amber-200
        rounded-lg p-2 px-2
        focus:outline-none focus:ring-2 focus:ring-amber-400 dark:focus:ring-amber-600
        transition-colors duration-200
      "
    >
      <option value="en">English</option>
      <option value="hi">हिंदी</option>
      <option value="es">Español</option>
    </select>
  );
};

export default LanguageDropdown;
