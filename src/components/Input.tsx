import React, { useMemo, useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  Text,
  StyleProp,
  NativeSyntheticEvent,
  TextInputFocusEventData,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface InputProps extends TextInputProps {
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  label?: string;
  errorText?: string;
  // Явно объявляем эти пропсы, чтобы TypeScript их видел
  onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
}

export default function Input({
  containerStyle,
  inputContainerStyle,
  inputStyle,
  label,
  errorText,
  onFocus,
  onBlur,
  ...rest
}: InputProps) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  // Оптимизация: стили пересчитываются только при смене темы
  const styles = useMemo(
    () =>
      StyleSheet.create({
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
      }),
    [theme]
  );

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          !!errorText && styles.inputContainerError,
          inputContainerStyle,
        ]}
      >
        <TextInput
          style={[styles.inputStyle, inputStyle]}
          placeholderTextColor={theme.colors.input.placeholder}
          onFocus={(e: NativeSyntheticEvent<TextInputFocusEventData>) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e: NativeSyntheticEvent<TextInputFocusEventData>) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />
      </View>

      {errorText ? <Text style={styles.errorText}>{errorText}</Text> : null}
    </View>
  );
}
