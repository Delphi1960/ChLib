import { darkTheme } from "./darkTheme";
import { lightTheme } from "./lightTheme";

export const themes = {
  light: lightTheme,
  dark: darkTheme,
} as const;

// --- Типы ---
export type ThemeName = keyof typeof themes; // "light" | "dark"
export type Theme = (typeof themes)[ThemeName]; // структура одной темы

export type ThemeStyle = {
  mode: "light" | "dark";
  colors: {
    // Основные цвета
    background: string;
    surface: string;
    primary: string;
    secondary: string;
    tertiary: string;
    text: string;
    itemText: string;
    itemIcon: string;
    secondaryText: string;
    icon: string;
    divider: string;

    // Кнопки ======================================================
    button: {
      primaryBackground: string;
      disabledBackground: string;
      activeBackground: string;
      normalBackground: string;
      borderColor: string;
      textColor: string;
      disabledBorderColor: string;
      disabledTextColor: string;
      iconColor: string;
      iconDisabledColor: string;
      outlinedTextColor: string;
      textModeTextColor: string;
      containedTextColor: string;
      outlinedBorderColor: string;
      error: string;
    };

    // Чекбокс ======================================================
    checkbox: {
      uncheckedColor: string;
      checkedColor: string;
      disabledColor: string;
      labelColor: string;
      borderColor: string;
    };

    // Modal ======================================================
    modal: {
      background: string;
      border: string;
      button: {
        ignore: string;
        yes: string;
        no: string;
        text: string;
      };
    };
    // INPUT ======================================================
    input: {
      border: string;
      background: string;
      text: string;
      placeholder: string;
    };
    // TAB ======================================================
    tab: {
      background: string;
      activeItemBackground: string;
      activeItemText: string;
      activeItemIcon: string;
      itemText: string;
      itemIcon: string;
      viewItem: string;
    };
    slider: {
      activeColor: string;
      inactiveColor: string;
      thumbColor: string;
    };
    progress: {
      activeColor: string;
      secondaryActiveColor: string;
      inactiveColor: string;
    };
    buttonSwitch: {
      colorIconOff: string;
      colorIconOn: string;
    };
    badge: {
      background: string;
      text: string;
    };
    activityIndicator: {
      color: string;
      trackColor: string;
    };
    radioButton: {
      checkedColor: string;
      uncheckedColor: string;
      disabledColor: string;
      labelColor: string;
    };
    list: {
      background: string;
      border: string;
      title: string;
      description: string;
      icon: string;
      chevron: string;
      sectionTitle: string;
    };
    textStroke: {
      strokeColor: string;
      shadowColor: string;
    };
    gradient: {
      colorPrimary: string[];
      colorSecondary: string[];
    };
  };
};
