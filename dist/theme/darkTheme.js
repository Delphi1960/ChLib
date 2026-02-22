"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.darkTheme = void 0;
// Темная тема
exports.darkTheme = {
    mode: "dark",
    colors: {
        // Основные цвета
        background: "#121212", // Очень темный фон
        primary: "#66BB6A", // Средне-яркий зеленый для контраста
        secondary: "#328361ff", // Оставил тот же, он достаточно темный
        tertiary: "#5E35B1",
        text: "#FFFFFF", // Белый текст
        itemText: "#f7e707ff",
        itemIcon: "#f7e707ff",
        secondaryText: "#BDBDBD", // Светло-серый
        icon: "#E0E0E0", // Светлые иконки
        divider: "#E0E0E0", // Яркий, контрастный светло-серый для темного фона
        // Кнопки ======================================================
        button: {
            primaryBackground: "#6cd9faff", // Синий, как в светлой теме
            disabledBackground: "#212121",
            activeBackground: "#4CAF50", // Темнее при нажатии
            normalBackground: "#424242", // Средний серый
            borderColor: "#66BB6A",
            textColor: "#FFFFFF", // Белый текст на синей кнопке
            disabledBorderColor: "#616161",
            disabledTextColor: "#757575",
            iconColor: "#66BB6A",
            iconDisabledColor: "#757575",
            outlinedTextColor: "#66BB6A",
            textModeTextColor: "#66BB6A",
            containedTextColor: "#FFFFFF",
            outlinedBorderColor: "#66BB6A",
            error: "#f80505ff", // Красный для ошибок
        },
        // Чекбокс ======================================================
        checkbox: {
            uncheckedColor: "#616161",
            checkedColor: "#66BB6A", // Активный: ЗЕЛЕНЫЙ
            disabledColor: "#757575",
            labelColor: "#FFFFFF",
            borderColor: "#616161",
        },
        // Modal ======================================================
        modal: {
            background: "#212121", // Слегка светлее фона
            border: "#424242",
            button: {
                ignore: "#BDBDBD",
                yes: "#66BB6A",
                no: "#C62828",
                text: "#FFFFFF",
            },
        },
        // INPUT ======================================================
        input: {
            border: "#616161",
            background: "#212121",
            text: "#FFFFFF",
            placeholder: "#757575",
        },
        // TAB ======================================================
        tab: {
            background: "#121212",
            activeItemBackground: "#66BB6A1A", // Полупрозрачный зеленый для выделения
            activeItemText: "#6cd9faff", // Текст активного таба
            activeItemIcon: "#6cd9faff",
            itemText: "#BDBDBD",
            itemIcon: "#BDBDBD",
            viewItem: "#424242",
        },
        slider: {
            activeColor: "#66BB6A",
            inactiveColor: "#616161",
            thumbColor: "#FFFFFF",
        },
        progress: {
            activeColor: "#66BB6A",
            secondaryActiveColor: "#4CAF50",
            inactiveColor: "#424242",
        },
        buttonSwitch: {
            colorIconOff: "#BDBDBD",
            colorIconOn: "#6cd9faff",
        },
        gradient: {
            colorPrimary: ["#1e1e1eff", "#2a2a2aff"],
            colorSecondary: ["#2a2a2aff", "#3c3c3cff"],
        },
    },
};
