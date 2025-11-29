import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useState, useEffect, useContext } from "react";
import { Appearance } from "react-native";
import { MMKV } from "react-native-mmkv";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";
// --- Хранилище MMKV ---
const storage = new MMKV();
const THEME_KEY = "@theme";
// // --- Типы ---
// type Theme = typeof lightTheme; // общая структура темы
// export type ThemeName = "light" | "dark" | "green";
// --- Словарь тем ---
const themes = {
    light: lightTheme,
    dark: darkTheme,
};
// --- Контекст ---
const ThemeContext = createContext({
    theme: lightTheme,
    themeName: "light",
    setTheme: () => { },
});
// --- Хук ---
export const useTheme = () => useContext(ThemeContext);
// --- Провайдер ---
export const ThemeProvider = ({ children }) => {
    const colorScheme = Appearance.getColorScheme();
    // Получение стартовой темы
    const getInitialTheme = () => {
        const storedTheme = storage.getString(THEME_KEY);
        if (storedTheme === "light" || storedTheme === "dark") {
            return storedTheme;
        }
        return colorScheme === "dark" ? "dark" : "light";
    };
    const [themeName, setThemeName] = useState(getInitialTheme);
    // Сохраняем выбор в MMKV
    useEffect(() => {
        storage.set(THEME_KEY, themeName);
    }, [themeName]);
    return (_jsx(ThemeContext.Provider, { value: {
            theme: themes[themeName], // ✅ TS теперь доволен
            themeName,
            setTheme: setThemeName,
        }, children: children }));
};
