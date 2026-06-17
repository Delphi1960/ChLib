import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState, forwardRef } from "react";
import { View, TextInput, StyleSheet, Text, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
const Input = forwardRef(({ containerStyle, inputContainerStyle, inputStyle, label, errorText, onFocus, onBlur, leftIcon, rightIcon, multiline, ...rest }, ref) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const styles = useMemo(() => StyleSheet.create({
        container: {
            width: "100%",
            marginBottom: 15,
        },
        inputContainer: {
            flexDirection: "row",
            alignItems: multiline ? "flex-start" : "center",
            borderWidth: 1,
            borderRadius: 8,
            paddingHorizontal: 10,
            backgroundColor: theme.colors.input.background,
            borderColor: theme.colors.input.border,
            paddingVertical: multiline ? 12 : 12, // Дадим одинаковый паддинг, без фиксированной высоты
        },
        inputContainerFocused: {
            borderColor: theme.colors.primary || theme.colors.input.border,
        },
        inputContainerError: {
            borderColor: theme.colors.button?.error || "red",
        },
        input: {
            flex: 1,
            fontSize: 16,
            fontWeight: "bold",
            color: theme.colors.input.text,
            textAlignVertical: multiline ? "top" : "center",
            paddingVertical: 0,
            minHeight: multiline ? 80 : undefined, // минимальная высота только для самого поля ввода в multiline
        },
        label: {
            fontSize: 14,
            color: theme.colors.text,
            marginBottom: 6,
            fontWeight: "500",
        },
        errorText: {
            fontSize: 12,
            color: theme.colors.button?.error || "red",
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
    }), [theme, multiline]);
    const handleFocus = (e) => {
        setIsFocused(true);
        onFocus?.(e);
    };
    const handleBlur = (e) => {
        setIsFocused(false);
        onBlur?.(e);
    };
    return (_jsxs(View, { style: [styles.container, containerStyle], children: [label && _jsx(Text, { style: styles.label, children: label }), _jsxs(View, { style: [
                    styles.inputContainer,
                    isFocused && styles.inputContainerFocused,
                    !!errorText && styles.inputContainerError,
                    inputContainerStyle,
                ], children: [leftIcon && _jsx(View, { style: styles.leftIconContainer, children: leftIcon }), _jsx(TextInput, { ref: ref, style: [styles.input, inputStyle], placeholderTextColor: theme.colors.input.placeholder, onFocus: handleFocus, onBlur: handleBlur, multiline: multiline, ...rest }), rightIcon && _jsx(View, { style: styles.rightIconContainer, children: rightIcon })] }), errorText && _jsx(Text, { style: styles.errorText, children: errorText })] }));
});
export default Input;
