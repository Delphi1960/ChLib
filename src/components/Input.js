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
import React, { useMemo, useState } from "react";
import { View, TextInput, StyleSheet, Text, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Input(_a) {
    var { containerStyle, inputContainerStyle, inputStyle, label, errorText, onFocus, onBlur } = _a, rest = __rest(_a, ["containerStyle", "inputContainerStyle", "inputStyle", "label", "errorText", "onFocus", "onBlur"]);
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    // Оптимизация: стили пересчитываются только при смене темы
    const styles = useMemo(() => {
        var _a, _b;
        return StyleSheet.create({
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
                borderColor: ((_a = theme.colors.button) === null || _a === void 0 ? void 0 : _a.error) || "red",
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
                color: ((_b = theme.colors.button) === null || _b === void 0 ? void 0 : _b.error) || "red",
                marginTop: 5,
            },
        });
    }, [theme]);
    return (<View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View style={[
            styles.inputContainer,
            isFocused && styles.inputContainerFocused,
            !!errorText && styles.inputContainerError,
            inputContainerStyle,
        ]}>
        <TextInput style={[styles.inputStyle, inputStyle]} placeholderTextColor={theme.colors.input.placeholder} onFocus={(e) => {
            setIsFocused(true);
            onFocus === null || onFocus === void 0 ? void 0 : onFocus(e);
        }} onBlur={(e) => {
            setIsFocused(false);
            onBlur === null || onBlur === void 0 ? void 0 : onBlur(e);
        }} {...rest}/>
      </View>

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
    </View>);
}
