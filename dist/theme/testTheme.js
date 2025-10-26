// Светлая тема
export const lightTheme = {
    mode: "light",
    colors: {
        // Основные цвета
        background: "#FFFFFF", // Чистый белый
        primary: "#4CDA64", // Зеленый (ключевой цвет)
        secondary: "#FF9500", // Оранжевый (акцентный/предупреждение)
        tertiary: "#5856D6", // Фиолетовый
        text: "#1C1C1E", // Почти черный для основного текста
        secondaryText: "#8E8E93", // Серый для подписей
        icon: "#636366", // Темно-серый для иконок
        divider: "#E5E5EA", // Очень светлый серый
        // Кнопки ======================================================
        button: {
            primaryBackground: "#4CDA64", // Зеленый
            disabledBackground: "#E5E5EA", // Светло-серый
            activeBackground: "#39AC52", // Более темный зеленый при нажатии
            normalBackground: "#F2F2F7", // Очень светлый фон
            borderColor: "#4CDA64",
            textColor: "#FFFFFF", // Белый текст на зеленой кнопке
            disabledBorderColor: "#D1D1D6",
            disabledTextColor: "#A0A0A0",
            iconColor: "#4CDA64", // Зеленый для иконок
            iconDisabledColor: "#A0A0A0",
            outlinedTextColor: "#4CDA64",
            textModeTextColor: "#4CDA64",
            containedTextColor: "#FFFFFF",
            outlinedBorderColor: "#4CDA64",
        },
        // Чекбокс ======================================================
        checkbox: {
            uncheckedColor: "#D1D1D6",
            checkedColor: "#4CDA64", // Зеленый
            disabledColor: "#A0A0A0",
            labelColor: "#1C1C1E",
            borderColor: "#D1D1D6",
        },
        // Modal ======================================================
        modal: {
            background: "#FFFFFF",
            border: "#D1D1D6",
            button: {
                ignore: "#8E8E93",
                yes: "#4CDA64", // Зеленый (позитивное действие)
                no: "#FF3B30", // Красный (негативное действие)
                text: "#1C1C1E",
            },
        },
        // INPUT ======================================================
        input: {
            border: "#D1D1D6",
            background: "#F2F2F7",
            text: "#1C1C1E",
            placeholder: "#C7C7CC",
        },
        // TAB ======================================================
        tab: {
            background: "#FFFFFF",
            activeItemBackground: "#4CDA641A", // Прозрачный зеленый
            activeItemText: "#4CDA64", // Зеленый
            activeItemIcon: "#4CDA64",
            itemText: "#636366",
            itemIcon: "#636366",
            viewItem: "#E5E5EA",
        },
        slider: {
            activeColor: "#4CDA64",
            inactiveColor: "#D1D1D6",
            thumbColor: "#FFFFFF",
        },
        progress: {
            activeColor: "#4CDA64",
            secondaryActiveColor: "#B0F0BA", // Светлый зеленый
            inactiveColor: "#E5E5EA",
        },
        buttonSwitch: {
            colorIconOff: "#8E8E93",
            colorIconOn: "#FFFFFF",
        },
    },
};
