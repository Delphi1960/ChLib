"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ThemeProvider = exports.useTheme = void 0;
const jsx_runtime_1 = require("react/jsx-runtime");
const react_1 = require("react");
const react_native_1 = require("react-native");
const lightTheme_1 = require("./lightTheme");
const darkTheme_1 = require("./darkTheme");
// --- Словарь тем ---
const themes = {
    light: lightTheme_1.lightTheme,
    dark: darkTheme_1.darkTheme,
};
// --- Контекст ---
const ThemeContext = (0, react_1.createContext)({
    theme: lightTheme_1.lightTheme,
    themeName: "light",
    setTheme: () => { },
});
// --- Хук ---
const useTheme = () => (0, react_1.useContext)(ThemeContext);
exports.useTheme = useTheme;
const ThemeProvider = ({ children, initialTheme, onThemeChange }) => {
    const colorScheme = react_native_1.Appearance.getColorScheme();
    const getStartingTheme = () => {
        // В приоритете - тема, которую передало приложение снаружи (прочитанная ими из их storage)
        if (initialTheme && (initialTheme === "light" || initialTheme === "dark")) {
            return initialTheme;
        }
        // Фолбэк на системную тему, если приложение ничего не передало или передало null (первый запуск)
        return colorScheme === "dark" ? "dark" : "light";
    };
    const [themeName, setThemeName] = (0, react_1.useState)(getStartingTheme);
    // Если приложение снаружи вдруг изменило initialTheme (например, получило тему с сервака асинхронно)
    (0, react_1.useEffect)(() => {
        if (initialTheme && initialTheme !== themeName) {
            setThemeName(initialTheme);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [initialTheme]);
    // Следим за системной темой, если initialTheme не задан
    (0, react_1.useEffect)(() => {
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
    const contextValue = (0, react_1.useMemo)(() => ({
        theme: themes[themeName] || lightTheme_1.lightTheme, // Фолбэк на случай кривого themeName
        themeName,
        setTheme: handleSetTheme,
    }), [themeName]);
    return ((0, jsx_runtime_1.jsx)(ThemeContext.Provider, { value: contextValue, children: children }));
};
exports.ThemeProvider = ThemeProvider;
