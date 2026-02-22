"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = Button;
const tslib_1 = require("tslib");
const jsx_runtime_1 = require("react/jsx-runtime");
const react_native_1 = require("react-native");
const Icon_1 = tslib_1.__importDefault(require("./Icon"));
const chlibTheme_1 = require("../theme/chlibTheme");
function Button({ title, onPress, buttonStyle, textStyle, isActive = false, iconName, iconFamily, iconSize, iconColor, imageSource, // <-- Новое свойство
imageStyle, // <-- Новое свойство
iconPosition = "left", disabled = false, styleDisabled, mode = "standart", }) {
    const { theme } = (0, chlibTheme_1.useTheme)();
    const styles = react_native_1.StyleSheet.create({
        baseButton: {
            margin: 5,
            borderRadius: 8,
            paddingVertical: 8,
            paddingHorizontal: 10,
            alignItems: "center",
            justifyContent: "center",
            minHeight: 40,
            minWidth: 50,
            flexDirection: "row",
        },
        standartButton: {
            backgroundColor: theme.colors.button.primaryBackground,
            borderColor: theme.colors.button.borderColor,
            borderWidth: 1,
            elevation: 5,
        },
        textButton: {
            backgroundColor: "transparent",
        },
        outlinedButton: {
            backgroundColor: "transparent",
            borderWidth: 1,
            borderColor: theme.colors.button.outlinedBorderColor || theme.colors.primary,
        },
        iconButton: {
            backgroundColor: "transparent",
            margin: 0,
            borderRadius: 0,
            paddingVertical: 0,
            paddingHorizontal: 0,
            minWidth: 10,
        },
        disabledButton: {
            backgroundColor: theme.colors.button.disabledBackground,
            borderColor: "white",
            borderWidth: 1,
        },
        disabledButton1: {
            backgroundColor: "transparent",
        },
        buttonWithIconAndText: {
            paddingHorizontal: 5,
        },
        pressed: {
            opacity: 0.7,
            transform: [{ scale: 0.98 }],
        },
        elementMarginRight: {
            // Переименовали для универсальности, было iconMarginRight
            marginRight: 8, // Чуть увеличил для эстетики, было 4
        },
        elementMarginLeft: {
            // Переименовали для универсальности, было iconMarginLeft
            marginLeft: 8,
        },
        buttonText: {
            fontSize: 16,
            fontWeight: "600",
            textAlign: "center",
            color: mode === "text"
                ? theme.colors.button.textModeTextColor
                : mode === "outlined"
                    ? theme.colors.button.outlinedTextColor
                    : theme.colors.button.containedTextColor,
        },
        buttonActiveBackground: {
            backgroundColor: theme.colors.button.activeBackground,
        },
        // Дефолтный стиль для картинки
        defaultImage: {
            resizeMode: "contain",
        },
    });
    // Вычисляем размер по умолчанию (для иконки и картинки)
    const defaultSize = (() => {
        switch (mode) {
            case "text":
                return 18;
            case "outlined":
                return 20;
            case "standart":
                return 22;
            case "icon":
                return 40;
            default:
                return 20;
        }
    })();
    const finalSize = iconSize ?? defaultSize;
    // Вспомогательная функция для рендера (Иконка или Картинка)
    const renderVisualElement = (position) => {
        // Стиль отступа зависит от позиции и наличия текста
        const marginStyle = title ? (position === "left" ? styles.elementMarginRight : styles.elementMarginLeft) : null;
        if (imageSource) {
            return ((0, jsx_runtime_1.jsx)(react_native_1.Image, { source: imageSource, style: [
                    styles.defaultImage,
                    { width: finalSize, height: finalSize }, // Применяем вычисленный размер
                    marginStyle,
                    imageStyle, // Пользовательские стили перекрывают дефолтные
                ] }));
        }
        if (iconName) {
            return ((0, jsx_runtime_1.jsx)(Icon_1.default, { name: iconName, family: iconFamily, size: finalSize, color: disabled ? theme.colors.button.iconDisabledColor : iconColor || theme.colors.button.iconColor, style: marginStyle }));
        }
        return null;
    };
    return ((0, jsx_runtime_1.jsxs)(react_native_1.Pressable, { onPress: onPress, disabled: disabled, style: ({ pressed }) => {
            const combinedStyles = [
                styles.baseButton,
                mode === "standart" && styles.standartButton,
                mode === "text" && styles.textButton,
                mode === "outlined" && styles.outlinedButton,
                mode === "icon" && styles.iconButton,
                disabled
                    ? mode === "standart" || mode === "outlined"
                        ? styles.disabledButton
                        : styles.disabledButton1
                    : null,
                ...(Array.isArray(buttonStyle) ? buttonStyle : [buttonStyle]).filter(Boolean),
                isActive && styles.buttonActiveBackground,
                // Если есть контент (иконка/картинка) и текст, добавляем padding
                (iconName || imageSource) && title ? styles.buttonWithIconAndText : undefined,
                !disabled && pressed ? styles.pressed : null,
            ];
            return combinedStyles;
        }, children: [iconPosition === "left" && renderVisualElement("left"), title && (0, jsx_runtime_1.jsx)(react_native_1.Text, { style: [styles.buttonText, textStyle], children: title }), iconPosition === "right" && renderVisualElement("right")] }));
}
