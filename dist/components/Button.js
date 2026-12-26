import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo } from "react";
import { Pressable, Text, StyleSheet, Image, } from "react-native";
import Icon from "./Icon";
import ActivityIndicator from "./ActivityIndicator";
import { useTheme } from "../theme/chlibTheme";
/**
 * Вычисляет размер иконки/картинки по умолчанию в зависимости от режима кнопки.
 */
function getDefaultIconSize(mode, size) {
    if (mode === "icon") {
        return size === "small" ? 28 : size === "large" ? 48 : 40;
    }
    const base = mode === "text" ? 18 : mode === "outlined" ? 20 : mode === "standart" ? 22 : 20;
    if (size === "small")
        return Math.max(14, base - 4);
    if (size === "large")
        return base + 2;
    return base;
}
/**
 * Универсальный компонент кнопки с поддержкой 5 режимов (`standart`, `outlined`, `text`, `icon`, `image`),
 * иконок, изображений, состояния загрузки (`loading`) и автоматической адаптацией к теме.
 */
function Button({ title, onPress, onLongPress, buttonStyle, style, textStyle, isActive = false, iconName, iconFamily, iconSize, iconColor, imageSource, imageStyle, iconPosition = "left", disabled = false, loading = false, styleDisabled, mode = "standart", size = "medium", accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const isDisabled = disabled || loading;
    const finalSize = iconSize ?? getDefaultIconSize(mode, size);
    const sizeContainerStyle = mode === "icon"
        ? undefined
        : size === "small"
            ? styles.sizeSmall
            : size === "large"
                ? styles.sizeLarge
                : undefined;
    const sizeTextStyle = size === "small"
        ? styles.textSmall
        : size === "large"
            ? styles.textLarge
            : undefined;
    // Если передан свой fontSize в textStyle — пропорционально подстраиваем отступы и minHeight/minWidth,
    // чтобы кнопка не была слишком широкой и высокой вокруг мелкого шрифта (перекрывается явным buttonStyle/style)
    const customFontSize = StyleSheet.flatten(textStyle)
        ?.fontSize;
    const autoFontSizeStyle = mode !== "icon" && typeof customFontSize === "number" && customFontSize > 0
        ? {
            paddingHorizontal: Math.max(4, Math.round(customFontSize * 0.65)),
            paddingVertical: Math.max(3, Math.round(customFontSize * 0.4)),
            minHeight: Math.max(24, Math.round(customFontSize * 2.2)),
            minWidth: Math.max(24, Math.round(customFontSize * 2.5)),
        }
        : undefined;
    // Цвет текста и иконки по умолчанию зависит от режима кнопки
    const defaultContentColor = mode === "standart"
        ? theme.colors.button.containedTextColor
        : mode === "text"
            ? theme.colors.button.textModeTextColor
            : mode === "outlined"
                ? theme.colors.button.outlinedTextColor
                : theme.colors.button.iconColor;
    const disabledContentColor = theme.colors.button.disabledTextColor ||
        theme.colors.button.iconDisabledColor;
    // Стили режима кнопки из текущей темы
    const modeStyle = mode === "standart"
        ? {
            backgroundColor: theme.colors.button.primaryBackground,
            borderColor: theme.colors.button.borderColor,
            borderWidth: 1,
            elevation: 4,
        }
        : mode === "outlined"
            ? {
                backgroundColor: "transparent",
                borderWidth: 1,
                borderColor: theme.colors.button.outlinedBorderColor || theme.colors.primary,
            }
            : mode === "text"
                ? styles.textButton
                : mode === "icon"
                    ? styles.iconButton
                    : styles.imageModeButton;
    // Стили отключённого состояния (сбрасываем elevation на Android)
    const disabledModeStyle = mode === "standart"
        ? {
            backgroundColor: theme.colors.button.disabledBackground,
            borderColor: "transparent",
            borderWidth: 1,
            elevation: 0,
        }
        : mode === "outlined"
            ? {
                backgroundColor: "transparent",
                borderColor: theme.colors.button.disabledBorderColor ||
                    theme.colors.button.disabledBackground,
                borderWidth: 1,
            }
            : styles.textButton;
    // Вспомогательная функция для рендера индикатора загрузки, иконки или картинки
    const renderVisualElement = (position) => {
        const marginStyle = title
            ? position === "left"
                ? styles.elementMarginRight
                : styles.elementMarginLeft
            : null;
        if (loading) {
            return (_jsx(ActivityIndicator, { size: Math.min(finalSize, 22), strokeWidth: 2.5, color: iconColor || defaultContentColor, style: marginStyle }));
        }
        if (imageSource && mode !== "image") {
            return (_jsx(Image, { source: imageSource, style: [
                    styles.defaultImage,
                    { width: finalSize, height: finalSize },
                    marginStyle,
                    imageStyle,
                ] }));
        }
        if (iconName) {
            return (_jsx(Icon, { name: iconName, family: iconFamily, size: finalSize, color: disabled
                    ? theme.colors.button.iconDisabledColor
                    : iconColor || defaultContentColor, style: marginStyle }));
        }
        return null;
    };
    return (_jsxs(Pressable, { testID: testID, onPress: onPress, onLongPress: onLongPress, disabled: isDisabled, accessibilityRole: "button", accessibilityLabel: accessibilityLabel ?? title, accessibilityState: { disabled: isDisabled, busy: loading }, style: ({ pressed }) => [
            styles.baseButton,
            sizeContainerStyle,
            autoFontSizeStyle,
            modeStyle,
            isActive && { backgroundColor: theme.colors.button.activeBackground },
            buttonStyle,
            style,
            disabled && disabledModeStyle,
            disabled && styles.disabledOpacity,
            disabled && styleDisabled,
            !isDisabled && pressed && styles.pressed,
        ], children: [mode === "image" && imageSource && (_jsx(Image, { source: imageSource, style: [
                    StyleSheet.absoluteFill,
                    styles.backgroundImage,
                    imageStyle,
                ] })), iconPosition === "left" && renderVisualElement("left"), title ? (_jsx(Text, { style: [
                    styles.buttonText,
                    sizeTextStyle,
                    { color: disabled ? disabledContentColor : defaultContentColor },
                    textStyle,
                    disabled && { color: disabledContentColor },
                ], children: title })) : null, iconPosition === "right" && renderVisualElement("right")] }));
}
const styles = StyleSheet.create({
    baseButton: {
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 40,
        minWidth: 44,
        flexDirection: "row",
    },
    sizeSmall: {
        borderRadius: 6,
        paddingVertical: 5,
        paddingHorizontal: 8,
        minHeight: 32,
        minWidth: 36,
    },
    sizeLarge: {
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 18,
        minHeight: 48,
        minWidth: 64,
    },
    textButton: {
        backgroundColor: "transparent",
    },
    iconButton: {
        backgroundColor: "transparent",
        margin: 0,
        borderRadius: 0,
        paddingVertical: 0,
        paddingHorizontal: 0,
        minWidth: 10,
    },
    imageModeButton: {
        backgroundColor: "transparent",
        borderWidth: 0,
        overflow: "hidden",
    },
    disabledOpacity: {
        opacity: 0.75,
    },
    pressed: {
        opacity: 0.75,
        transform: [{ scale: 0.98 }],
    },
    elementMarginRight: {
        marginRight: 8,
    },
    elementMarginLeft: {
        marginLeft: 8,
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "600",
        textAlign: "center",
    },
    textSmall: {
        fontSize: 13,
    },
    textLarge: {
        fontSize: 17,
    },
    defaultImage: {
        resizeMode: "contain",
    },
    backgroundImage: {
        width: "100%",
        height: "100%",
        resizeMode: "stretch",
    },
});
export default memo(Button);
