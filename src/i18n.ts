import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      selectLanguage: "Select Language",
      title: "2048 Game",
      startGame: "Start Game",
      restart: "Restart",
      gameOver: "Game Over",
      yourScore: "Your Score",
      gameBoardPlaceholder: "Game board initialization area...",
      gridInfo: "(The grid and tile logic will be implemented here.)",
      playInstructions: "Use the arrow keys to play!",
    },
  },
  hi: {
    translation: {
      selectLanguage: "भाषा चुनें",
      title: "2048 खेल",
      startGame: "खेल शुरू करें",
      restart: "पुनः आरंभ",
      gameOver: "खेल समाप्त",
      yourScore: "आपका स्कोर",
      gameBoardPlaceholder: "खेल बोर्ड आरंभ क्षेत्र...",
      gridInfo: "(ग्रिड और टाइल लॉजिक यहां लागू किया जाएगा।)",
      playInstructions: "खेलने के लिए एरो कुंजियों का उपयोग करें!",
    },
  },
  es: {
    translation: {
      selectLanguage: "Seleccionar idioma",
      title: "Juego 2048",
      startGame: "Iniciar Juego",
      restart: "Reiniciar",
      gameOver: "Juego Terminado",
      yourScore: "Tu Puntuación",
      gameBoardPlaceholder: "Área de inicialización del tablero de juego...",
      gridInfo:
        "(La cuadrícula y la lógica de las fichas se implementarán aquí.)",
      playInstructions: "¡Usa las flechas para jugar!",
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

export default i18n;
