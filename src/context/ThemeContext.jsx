import { createContext, useContext, useEffect, useMemo, useState } from "react";

const THEME_KEY = "cc_theme";
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "dark");

  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem("cc_sound") !== "off");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const playSpaceSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(theme === 'dark' ? 800 : 300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(theme === 'dark' ? 100 : 600, ctx.currentTime + 0.15);
      
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch (e) {
      console.log('Audio disabled');
    }
  };

  const handleToggle = () => {
    playSpaceSound();
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === "dark",
      toggleTheme: handleToggle,
      soundEnabled,
      toggleSound: () => {
        setSoundEnabled(prev => {
          const next = !prev;
          localStorage.setItem("cc_sound", next ? "on" : "off");
          return next;
        });
      }
    }),
    [theme, soundEnabled]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return context;
}
