import React, { ReactNode } from "react";
import { ThemeName, Theme } from "./themes";
export type ThemeContextType = {
    theme: Theme;
    themeName: ThemeName;
    setTheme: (name: ThemeName) => void;
};
export declare const useTheme: () => ThemeContextType;
export declare const ThemeProvider: ({ children }: {
    children: ReactNode;
}) => React.JSX.Element;
