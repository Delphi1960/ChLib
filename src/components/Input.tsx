// Input.tsx
import React from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  Text, // Импортируем пропсы TextInput для полной совместимости
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

// Определяем пропсы для нашего компонента Input
interface InputProps extends TextInputProps {
  // Расширяем TextInputProps для передачи стандартных пропсов TextInput
  containerStyle?: ViewStyle | ViewStyle[]; // Стили для самого внешнего контейнера (View)
  inputContainerStyle?: ViewStyle | ViewStyle[]; // Стили для контейнера вокруг TextInput
  inputStyle?: TextStyle | TextStyle[]; // Стили для текста внутри TextInput
  // Дополнительные пропсы, если нужно:
  label?: string; // Опциональная метка над полем ввода
  errorText?: string; // Опциональный текст ошибки под полем ввода
}

export default function Input({
  containerStyle,
  inputContainerStyle,
  inputStyle,
  label,
  errorText,
  // Все остальные пропсы TextInput, которые будут переданы напрямую
  ...rest // Остальные пропсы (value, onChangeText, placeholder, keyboardType и т.д.)
}: InputProps) {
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

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label]}>{label}</Text>}
      <View style={[styles.inputContainer, inputContainerStyle]}>
        <TextInput
          style={[styles.inputStyle, inputStyle]}
          placeholderTextColor={theme.colors.input.placeholder} // Цвет плейсхолдера
          {...rest} // Передаем все остальные пропсы (value, onChangeText, placeholder, keyboardType и т.д.)
        />
      </View>
      {errorText && <Text style={styles.errorText}>{errorText}</Text>}
    </View>
  );
}
