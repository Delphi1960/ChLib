import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
import { View, TextInput, StyleSheet, Text, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Input({ containerStyle, inputContainerStyle, inputStyle, label, errorText, onFocus, onBlur, ...rest }) {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    // Оптимизация: стили пересчитываются только при смене темы
    const styles = useMemo(() => StyleSheet.create({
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
            backgroundColor: theme.colors.input.background,
            borderColor: theme.colors.input.border,
        },
        inputContainerFocused: {
            // Приоритет цвета при фокусе
            borderColor: theme.colors.primary || theme.colors.input.border,
        },
        inputContainerError: {
            borderColor: theme.colors.button?.error || "red",
        },
        inputStyle: {
            flex: 1,
            minHeight: 40,
            fontSize: 16,
            fontWeight: "bold",
            color: theme.colors.input.text,
            textAlignVertical: "top", // Для Android (multiline)
        },
        label: {
            fontSize: 14,
            color: theme.colors.text,
            marginBottom: 5,
            fontWeight: "500",
        },
        errorText: {
            fontSize: 12,
            color: theme.colors.button?.error || "red",
            marginTop: 5,
        },
    }), [theme]);
    return (_jsxs(View, { style: [styles.container, containerStyle], children: [label && _jsx(Text, { style: styles.label, children: label }), _jsx(View, { style: [
                    styles.inputContainer,
                    isFocused && styles.inputContainerFocused,
                    !!errorText && styles.inputContainerError,
                    inputContainerStyle,
                ], children: _jsx(TextInput, { style: [styles.inputStyle, inputStyle], placeholderTextColor: theme.colors.input.placeholder, onFocus: (e) => {
                        setIsFocused(true);
                        onFocus?.(e);
                    }, onBlur: (e) => {
                        setIsFocused(false);
                        onBlur?.(e);
                    }, ...rest }) }), errorText ? _jsx(Text, { style: styles.errorText, children: errorText }) : null] }));
}
