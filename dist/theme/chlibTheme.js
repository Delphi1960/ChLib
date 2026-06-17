import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useState, useEffect, useContext, useMemo } from "react";
import { Appearance } from "react-native";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";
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
export const ThemeProvider = ({ children, initialTheme, onThemeChange }) => {
    const colorScheme = Appearance.getColorScheme();
    const getStartingTheme = () => {
        // В приоритете - тема, которую передало приложение снаружи (прочитанная ими из их storage)
        if (initialTheme && (initialTheme === "light" || initialTheme === "dark")) {
            return initialTheme;
        }
        // Фолбэк на системную тему, если приложение ничего не передало или передало null (первый запуск)
        return colorScheme === "dark" ? "dark" : "light";
    };
    const [themeName, setThemeName] = useState(getStartingTheme);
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
    const handleSetTheme = (newTheme) => {
        setThemeName(newTheme);
        // Говорим приложению "я переключил тему, сохрани это у себя"
        if (onThemeChange) {
            onThemeChange(newTheme);
        }
    };
    // Мемоизируем value, чтобы избежать лишних ререндеров
    const contextValue = useMemo(() => ({
        theme: themes[themeName] || lightTheme, // Фолбэк на случай кривого themeName
        themeName,
        setTheme: handleSetTheme,
    }), [themeName]);
    return (_jsx(ThemeContext.Provider, { value: contextValue, children: children }));
};
