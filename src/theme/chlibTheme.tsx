import React, { createContext, useState, useEffect, useContext, ReactNode } from "react";
import { Appearance } from "react-native";
import { MMKV } from "react-native-mmkv";
import { ThemeName, Theme } from "./themes";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";

// --- Хранилище MMKV ---
const storage = new MMKV();
const THEME_KEY = "@theme";

// // --- Типы ---
// type Theme = typeof lightTheme; // общая структура темы
// export type ThemeName = "light" | "dark" | "green";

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
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const colorScheme = Appearance.getColorScheme();

  // Получение стартовой темы
  const getInitialTheme = (): ThemeName => {
    const storedTheme = storage.getString(THEME_KEY);
    if (storedTheme === "light" || storedTheme === "dark") {
      return storedTheme;
    }
    return colorScheme === "dark" ? "dark" : "light";
  };

  const [themeName, setThemeName] = useState<ThemeName>(getInitialTheme);

  // Сохраняем выбор в MMKV
  useEffect(() => {
    storage.set(THEME_KEY, themeName);
  }, [themeName]);

  return (
    <ThemeContext.Provider
      value={{
        theme: themes[themeName as ThemeName], // ✅ TS теперь доволен
        themeName,
        setTheme: setThemeName,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};
