var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
// Input.tsx
import React from "react";
import { View, TextInput, StyleSheet, Text, // Импортируем пропсы TextInput для полной совместимости
 } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Input(_a) {
    var { containerStyle, inputContainerStyle, inputStyle, label, errorText } = _a, 
    // Все остальные пропсы TextInput, которые будут переданы напрямую
    rest = __rest(_a, ["containerStyle", "inputContainerStyle", "inputStyle", "label", "errorText"]) // Остальные пропсы (value, onChangeText, placeholder, keyboardType и т.д.)
    ;
    const { theme } = useTheme(); // Используем хук useTheme для получения текущей темы
    const styles = StyleSheet.create({
        container: {
            width: "100%",
            marginBottom: 15, // Отступ между полями ввода
        },
        inputContainer: {
            flexDirection: "row",
            alignItems: "center",
            borderWidth: 1,
            borderColor: theme.colors.input.border,
            borderRadius: 8,
            paddingHorizontal: 10,
            backgroundColor: theme.colors.input.background,
        },
        inputStyle: {
            flex: 1, // Чтобы TextInput занимал все доступное пространство
            minHeight: 40, // Минимальная высота поля ввода
            fontSize: 16,
            fontWeight: "bold",
            color: theme.colors.input.text,
        },
        label: {
            fontSize: 14,
            color: theme.colors.text,
            marginBottom: 5,
            fontWeight: "500",
        },
        errorText: {
            fontSize: 12,
            color: "red",
            marginTop: 5,
        },
    });
    return (React.createElement(View, { style: [styles.container, containerStyle] },
        label && React.createElement(Text, { style: [styles.label] }, label),
        React.createElement(View, { style: [styles.inputContainer, inputContainerStyle] },
            React.createElement(TextInput, Object.assign({ style: [styles.inputStyle, inputStyle], placeholderTextColor: theme.colors.input.placeholder }, rest))),
        errorText && React.createElement(Text, { style: styles.errorText }, errorText)));
}
