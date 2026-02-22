import { ReactNode } from "react";
import { ThemeName, Theme } from "./themes";
export type ThemeContextType = {
    theme: Theme;
    themeName: ThemeName;
    setTheme: (name: ThemeName) => void;
};
export declare const useTheme: () => ThemeContextType;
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
export declare const ThemeProvider: ({ children, initialTheme, onThemeChange }: ThemeProviderProps) => import("react/jsx-runtime").JSX.Element;
