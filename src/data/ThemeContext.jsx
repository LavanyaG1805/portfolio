import { createContext, useContext, useState, useEffect } from "react";
import { themes } from "./portfolio";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [themeIndex, setThemeIndex] = useState(0);
  const theme = themes[themeIndex];

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--accent-soft", theme.accentSoft);
    root.style.setProperty("--accent-glow", theme.accentGlow);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeIndex, setThemeIndex }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
