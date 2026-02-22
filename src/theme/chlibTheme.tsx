import React, { createContext, useState, useEffect, useContext, ReactNode, useMemo } from "react";
import { Appearance } from "react-native";
import { ThemeName, Theme } from "./themes";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";

// --- Словарь тем ---
const themes: Record<ThemeName, Theme> = {
  light: lightTheme,
  dark: darkTheme,
};

// --- Тип контекста ---
export type ThemeContextType = {
  theme: Theme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
};

// --- Контекст ---
const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  themeName: "light",
  setTheme: () => {},
});

// --- Хук ---
export const useTheme = () => useContext(ThemeContext);

// --- Провайдер ---
export interface ThemeProviderProps {
  children: ReactNode;
  /**
   * Тема, которая будет применена при первой загрузке (если передана строка).
   * Если `null` или `undefined`, используется системная тема (Appearance).
   */
  initialTheme?: ThemeName | null;
  /**
   * Callback, который вызывается каждый раз, когда тема меняется через `setTheme`.
   * Здесь конечное приложение должно сохранять новую тему в MMKV/AsyncStorage.
   */
  onThemeChange?: (newTheme: ThemeName) => void;
}

export const ThemeProvider = ({ children, initialTheme, onThemeChange }: ThemeProviderProps) => {
  const colorScheme = Appearance.getColorScheme();

  const getStartingTheme = (): ThemeName => {
    // В приоритете - тема, которую передало приложение снаружи (прочитанная ими из их storage)
    if (initialTheme && (initialTheme === "light" || initialTheme === "dark")) {
      return initialTheme;
    }
    // Фолбэк на системную тему, если приложение ничего не передало или передало null (первый запуск)
    return colorScheme === "dark" ? "dark" : "light";
  };

  const [themeName, setThemeName] = useState<ThemeName>(getStartingTheme);

  // Если приложение снаружи вдруг изменило initialTheme (например, получило тему с сервака асинхронно)
  useEffect(() => {
    if (initialTheme && initialTheme !== themeName) {
      setThemeName(initialTheme);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTheme]);

  // Следим за системной темой, если initialTheme не задан
  useEffect(() => {
    if (!initialTheme) {
      setThemeName(colorScheme === "dark" ? "dark" : "light");
    }
  }, [colorScheme, initialTheme]);

  const handleSetTheme = (newTheme: ThemeName) => {
    setThemeName(newTheme);
    // Говорим приложению "я переключил тему, сохрани это у себя"
    if (onThemeChange) {
      onThemeChange(newTheme);
    }
  };

  // Мемоизируем value, чтобы избежать лишних ререндеров
  const contextValue = useMemo(
    () => ({
      theme: themes[themeName as ThemeName] || lightTheme, // Фолбэк на случай кривого themeName
      themeName,
      setTheme: handleSetTheme,
    }),
    [themeName]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};
