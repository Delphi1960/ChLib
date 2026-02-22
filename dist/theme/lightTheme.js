"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lightTheme = void 0;
// Светлая тема
exports.lightTheme = {
    mode: "light",
    colors: {
        // Основные цвета
        background: "#FFFFFF", // Чистый белый фон
        primary: "#388E3C", // Глубокий, насыщенный зеленый
        secondary: "#003d25ff",
        tertiary: "#5E35B1",
        text: "#212121", // Очень темный текст
        itemText: "#f7e707ff",
        itemIcon: "#f7e707ff",
        secondaryText: "#757575", // Средний серый
        icon: "#616161",
        divider: "#424242", // Очень контрастный темный серый для светлого фона
        // Кнопки ======================================================
        button: {
            primaryBackground: "#070bf1ff", // Активная кнопка: ЗЕЛЕНАЯ
            disabledBackground: "#E0E0E0",
            activeBackground: "#2E7D32", // Темнее зеленого при нажатии
            normalBackground: "#bdddf8ff", // Светло-серый фон для обычных кнопок
            borderColor: "#388E3C",
            textColor: "#FFFFFF", // Текст на primaryBackground: БЕЛЫЙ
            disabledBorderColor: "#BDBDBD",
            disabledTextColor: "#9E9E9E",
            iconColor: "#388E3C",
            iconDisabledColor: "#9E9E9E",
            outlinedTextColor: "#388E3C",
            textModeTextColor: "#388E3C",
            containedTextColor: "#FFFFFF",
            outlinedBorderColor: "#388E3C",
            error: "#f80505ff",
        },
        // Чекбокс ======================================================
        checkbox: {
            uncheckedColor: "#BDBDBD",
            checkedColor: "#388E3C", // Активный: ЗЕЛЕНЫЙ
            disabledColor: "#9E9E9E",
            labelColor: "#212121",
            borderColor: "#BDBDBD",
        },
        // Modal ======================================================
        modal: {
            background: "#FFFFFF",
            border: "#BDBDBD",
            button: {
                ignore: "#757575",
                yes: "#388E3C",
                no: "#C62828",
                text: "#212121",
            },
        },
        // INPUT ======================================================
        input: {
            border: "#BDBDBD",
            background: "#FAFAFA", // Слегка серый фон
            text: "#212121",
            placeholder: "#BDBDBD",
        },
        // TAB ======================================================
        tab: {
            background: "#fcf7b6ff",
            activeItemBackground: "#388E3C1A", // Полупрозрачный зеленый для выделения
            activeItemText: "#0d2f79ff", // Текст активного таба: ЗЕЛЕНЫЙ
            activeItemIcon: "#0d2f79ff",
            itemText: "#080808ff",
            itemIcon: "#080808ff",
            viewItem: "#E0E0E0",
        },
        slider: {
            activeColor: "#1900fcff",
            inactiveColor: "#BDBDBD",
            thumbColor: "#FFFFFF", // Бегунок: БЕЛЫЙ
        },
        progress: {
            activeColor: "#1f06a8ff",
            secondaryActiveColor: "#f5f106ff",
            inactiveColor: "#E0E0E0",
        },
        buttonSwitch: {
            colorIconOff: "#757575",
            colorIconOn: "#070bf1ff",
        },
        gradient: {
            colorPrimary: ["#c7fdceff", "#d3fad8ff"],
            colorSecondary: ["#fff8b8ff", "#c6f8cdff"],
        },
    },
};
