import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, forwardRef, memo } from "react";
import { View, TextInput, StyleSheet, Text, Pressable, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
import Icon from "./Icon";
/**
 * Универсальное текстовое поле с поддержкой лейбла, иконок слева/справа,
 * валидации (`errorText`), подсказки (`helperText`), кнопки очистки (`clearable`),
 * состояния `disabled`, `forwardRef` и автоматической адаптацией к теме.
 */
const Input = forwardRef(({ containerStyle, inputContainerStyle, inputStyle, labelStyle, errorStyle, helperStyle, label, errorText, helperText, onFocus, onBlur, leftIcon, rightIcon, clearable = false, onClear, disabled = false, editable, multiline, value, onChangeText, placeholderTextColor, style, ...rest }, ref) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    // Итоговая доступность редактирования
    const isEditable = !disabled && editable !== false;
    const isDisabled = !isEditable;
    // Кнопка очистки показывается только если включён clearable, поле редактируемо и не пустое
    const showClearButton = clearable && isEditable && typeof value === "string" && value.length > 0;
    const handleFocus = (e) => {
        setIsFocused(true);
        onFocus?.(e);
    };
    const handleBlur = (e) => {
        setIsFocused(false);
        onBlur?.(e);
    };
    const handleClear = () => {
        onChangeText?.("");
        onClear?.();
    };
    // Цвет рамки: ошибка -> фокус -> обычное состояние
    const borderColor = errorText
        ? theme.colors.button?.error || "#DC2626"
        : isFocused
            ? theme.colors.primary || theme.colors.input.border
            : theme.colors.input.border;
    return (_jsxs(View, { style: [styles.container, containerStyle], children: [label ? (_jsx(Text, { style: [
                    styles.label,
                    { color: theme.colors.text },
                    isDisabled && styles.disabledText,
                    labelStyle,
                ], children: label })) : null, _jsxs(View, { style: [
                    styles.inputContainer,
                    multiline && styles.inputContainerMultiline,
                    {
                        backgroundColor: theme.colors.input.background,
                        borderColor,
                    },
                    isDisabled && styles.disabledContainer,
                    inputContainerStyle,
                ], children: [leftIcon ? (_jsx(View, { style: styles.leftIconContainer, children: leftIcon })) : null, _jsx(TextInput, { ref: ref, value: value, onChangeText: onChangeText, editable: isEditable, multiline: multiline, placeholderTextColor: placeholderTextColor ?? theme.colors.input.placeholder, onFocus: handleFocus, onBlur: handleBlur, style: [
                            styles.input,
                            multiline && styles.inputMultiline,
                            { color: theme.colors.input.text },
                            inputStyle,
                            style,
                        ], ...rest }), showClearButton ? (_jsx(Pressable, { onPress: handleClear, hitSlop: 8, accessibilityRole: "button", accessibilityLabel: "\u041E\u0447\u0438\u0441\u0442\u0438\u0442\u044C \u043F\u043E\u043B\u0435", style: ({ pressed }) => [
                            styles.rightIconContainer,
                            pressed && styles.pressed,
                        ], children: _jsx(Icon, { name: "close-circle", size: 18, color: theme.colors.secondaryText }) })) : null, rightIcon ? (_jsx(View, { style: styles.rightIconContainer, children: rightIcon })) : null] }), errorText ? (_jsx(Text, { style: [
                    styles.errorText,
                    { color: theme.colors.button?.error || "#DC2626" },
                    errorStyle,
                ], children: errorText })) : helperText ? (_jsx(Text, { style: [
                    styles.helperText,
                    { color: theme.colors.secondaryText },
                    helperStyle,
                ], children: helperText })) : null] }));
});
Input.displayName = "Input";
const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginBottom: 15,
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 12,
    },
    inputContainerMultiline: {
        alignItems: "flex-start",
    },
    disabledContainer: {
        opacity: 0.55,
    },
    disabledText: {
        opacity: 0.6,
    },
    input: {
        flex: 1,
        fontSize: 16,
        textAlignVertical: "center",
        paddingVertical: 0,
    },
    inputMultiline: {
        textAlignVertical: "top",
        minHeight: 80,
    },
    label: {
        fontSize: 14,
        marginBottom: 6,
        fontWeight: "500",
    },
    errorText: {
        fontSize: 12,
        marginTop: 4,
    },
    helperText: {
        fontSize: 12,
        marginTop: 4,
    },
    leftIconContainer: {
        marginRight: 8,
        justifyContent: "center",
    },
    rightIconContainer: {
        marginLeft: 8,
        justifyContent: "center",
    },
    pressed: {
        opacity: 0.6,
    },
});
export default memo(Input);
