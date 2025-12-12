import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const THEME_OPTIONS = [
  { id: "theme-dark", label: "Dark" },
  { id: "theme-light", label: "Light" },
];

const STORAGE_KEY = "esa-theme";

export const ThemeContext = createContext({
  theme: "theme-dark",
  setTheme: () => { },
  cycleTheme: () => { },
  themes: THEME_OPTIONS,
});

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    const valid = THEME_OPTIONS.some((option) => option.id === stored);
    return valid ? stored : "theme-dark";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    THEME_OPTIONS.forEach((option) => root.classList.remove(option.id));
    root.classList.add(theme);
  }, [theme]);

  const cycleTheme = useCallback(() => {
    const currentIndex = THEME_OPTIONS.findIndex((option) => option.id === theme);
    const nextIndex = (currentIndex + 1) % THEME_OPTIONS.length;
    setTheme(THEME_OPTIONS[nextIndex].id);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, setTheme, cycleTheme, themes: THEME_OPTIONS }),
    [theme, cycleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
