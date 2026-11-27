import React, { useState, forwardRef, memo } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
  Text,
  StyleProp,
  Pressable,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";
import Icon from "./Icon";

/**
 * Пропсы компонента Input.
 * Наследует все стандартные пропсы `TextInputProps` из React Native.
 */
export interface InputProps extends TextInputProps {
  /**
   * Заголовок (лейбл), отображаемый над полем ввода.
   */
  label?: string;

  /**
   * Текст ошибки под полем. При наличии подсвечивает рамку цветом ошибки.
   */
  errorText?: string;

  /**
   * Текст-подсказка под полем (отображается, если не задан `errorText`).
   */
  helperText?: string;

  /**
   * Иконка или любой ReactNode слева внутри поля ввода.
   */
  leftIcon?: React.ReactNode;

  /**
   * Иконка или любой ReactNode справа внутри поля ввода (например, кнопка показа пароля).
   */
  rightIcon?: React.ReactNode;

  /**
   * Показывает кнопку быстрой очистки (`close-circle`), когда в поле есть текст (`value`)
   * и поле доступно для редактирования.
   * @default false
   */
  clearable?: boolean;

  /**
   * Коллбек при нажатии на кнопку очистки (вызывается дополнительно к `onChangeText?.('')`).
   */
  onClear?: () => void;

  /**
   * Отключает поле ввода (`editable = false`) и визуально приглушает его.
   * @default false
   */
  disabled?: boolean;

  /**
   * Стили внешнего контейнера всего компонента (включая лейбл и ошибку).
   */
  containerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили рамки/обёртки поля ввода (включая иконки).
   */
  inputContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили самого `TextInput` (объединяются со стандартным пропом `style`).
   */
  inputStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста заголовка (`label`).
   */
  labelStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста ошибки (`errorText`).
   */
  errorStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста подсказки (`helperText`).
   */
  helperStyle?: StyleProp<TextStyle>;
}

/**
 * Универсальное текстовое поле с поддержкой лейбла, иконок слева/справа,
 * валидации (`errorText`), подсказки (`helperText`), кнопки очистки (`clearable`),
 * состояния `disabled`, `forwardRef` и автоматической адаптацией к теме.
 */
const Input = forwardRef<any, InputProps>(
  (
    {
      containerStyle,
      inputContainerStyle,
      inputStyle,
      labelStyle,
      errorStyle,
      helperStyle,
      label,
      errorText,
      helperText,
      onFocus,
      onBlur,
      leftIcon,
      rightIcon,
      clearable = false,
      onClear,
      disabled = false,
      editable,
      multiline,
      value,
      onChangeText,
      placeholderTextColor,
      style,
      ...rest
    },
    ref
  ) => {
    const { theme } = useTheme();
    const [isFocused, setIsFocused] = useState(false);

    // Итоговая доступность редактирования
    const isEditable = !disabled && editable !== false;
    const isDisabled = !isEditable;

    // Кнопка очистки показывается только если включён clearable, поле редактируемо и не пустое
    const showClearButton =
      clearable && isEditable && typeof value === "string" && value.length > 0;

    const handleFocus: TextInputProps["onFocus"] = (e) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    const handleBlur: TextInputProps["onBlur"] = (e) => {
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

    return (
      <View style={[styles.container, containerStyle]}>
        {/* Заголовок поля */}
        {label ? (
          <Text
            style={[
              styles.label,
              { color: theme.colors.text },
              isDisabled && styles.disabledText,
              labelStyle,
            ]}
          >
            {label}
          </Text>
        ) : null}

        {/* Контейнер самого поля с рамкой и иконками */}
        <View
          style={[
            styles.inputContainer,
            multiline && styles.inputContainerMultiline,
            {
              backgroundColor: theme.colors.input.background,
              borderColor,
            },
            isDisabled && styles.disabledContainer,
            inputContainerStyle,
          ]}
        >
          {/* Левая иконка */}
          {leftIcon ? (
            <View style={styles.leftIconContainer}>{leftIcon}</View>
          ) : null}

          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            editable={isEditable}
            multiline={multiline}
            placeholderTextColor={
              placeholderTextColor ?? theme.colors.input.placeholder
            }
            onFocus={handleFocus}
            onBlur={handleBlur}
            style={[
              styles.input,
              multiline && styles.inputMultiline,
              { color: theme.colors.input.text },
              inputStyle,
              style,
            ]}
            {...rest}
          />

          {/* Кнопка быстрой очистки текста */}
          {showClearButton ? (
            <Pressable
              onPress={handleClear}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Очистить поле"
              style={({ pressed }) => [
                styles.rightIconContainer,
                pressed && styles.pressed,
              ]}
            >
              <Icon
                name="close-circle"
                size={18}
                color={theme.colors.secondaryText}
              />
            </Pressable>
          ) : null}

          {/* Правая иконка */}
          {rightIcon ? (
            <View style={styles.rightIconContainer}>{rightIcon}</View>
          ) : null}
        </View>

        {/* Текст ошибки или подсказки */}
        {errorText ? (
          <Text
            style={[
              styles.errorText,
              { color: theme.colors.button?.error || "#DC2626" },
              errorStyle,
            ]}
          >
            {errorText}
          </Text>
        ) : helperText ? (
          <Text
            style={[
              styles.helperText,
              { color: theme.colors.secondaryText },
              helperStyle,
            ]}
          >
            {helperText}
          </Text>
        ) : null}
      </View>
    );
  }
);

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
