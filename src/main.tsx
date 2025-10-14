import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'
import "./i18n"

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
  <StrictMode>
    <App />
  </StrictMode>,
  </ThemeProvider>
)
