import React from "react";
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
  StyleProp,
  Image,
  ImageSourcePropType,
  ImageStyle,
} from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";

export type ButtonProps = {
  title?: string;
  onPress: (event: GestureResponderEvent) => void;
  buttonStyle?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
  isActive?: boolean;

  // Свойства иконки
  iconName?: string;
  iconFamily?: string;
  iconSize?: number;
  iconColor?: string;

  // Новые свойства для изображения
  imageSource?: ImageSourcePropType;
  imageStyle?: ImageStyle;

  // Общие свойства
  iconPosition?: "left" | "right"; // Работает и для иконки, и для картинки
  disabled?: boolean;
  styleDisabled?: ViewStyle | ViewStyle[];
  mode?: "text" | "outlined" | "standart" | "icon" | "image";
};

export default function Button({
  title,
  onPress,
  buttonStyle,
  textStyle,
  isActive = false,
  iconName,
  iconFamily,
  iconSize,
  iconColor,
  imageSource, // <-- Новое свойство
  imageStyle, // <-- Новое свойство
  iconPosition = "left",
  disabled = false,
  styleDisabled,
  mode = "standart",
}: ButtonProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    baseButton: {
      // margin: 5,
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
      borderColor:
        theme.colors.button.outlinedBorderColor || theme.colors.primary,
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

    disabledButton: {
      backgroundColor: theme.colors.button.disabledBackground,
      borderColor: "transparent",
      borderWidth: 1,
    },

    disabledButtonOutlined: {
      backgroundColor: "transparent",
      borderColor:
        theme.colors.button.disabledBorderColor ||
        theme.colors.button.disabledBackground,
      borderWidth: 1,
    },

    disabledButtonText: {
      backgroundColor: "transparent",
    },

    disabledText: {
      color:
        theme.colors.button.disabledTextColor ||
        theme.colors.button.iconDisabledColor,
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
      color: disabled
        ? theme.colors.button.iconDisabledColor
        : mode === "text"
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
  const renderVisualElement = (position: "left" | "right") => {
    // Стиль отступа зависит от позиции и наличия текста
    const marginStyle = title
      ? position === "left"
        ? styles.elementMarginRight
        : styles.elementMarginLeft
      : null;

    if (imageSource && mode !== "image") {
      return (
        <Image
          source={imageSource}
          style={[
            styles.defaultImage,
            { width: finalSize, height: finalSize }, // Применяем вычисленный размер
            marginStyle,
            imageStyle, // Пользовательские стили перекрывают дефолтные
          ]}
        />
      );
    }

    if (iconName) {
      return (
        <Icon
          name={iconName}
          family={iconFamily}
          size={finalSize}
          color={
            disabled
              ? theme.colors.button.iconDisabledColor
              : iconColor || theme.colors.button.iconColor
          }
          style={marginStyle}
        />
      );
    }

    return null;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }: { pressed: boolean }): StyleProp<ViewStyle> => {
        const combinedStyles: StyleProp<ViewStyle> = [
          styles.baseButton,
          mode === "standart" && styles.standartButton,
          mode === "text" && styles.textButton,
          mode === "outlined" && styles.outlinedButton,
          mode === "icon" && styles.iconButton,
          mode === "image" && styles.imageModeButton,
          isActive && styles.buttonActiveBackground,
          ...(Array.isArray(buttonStyle) ? buttonStyle : [buttonStyle]).filter(
            Boolean,
          ),
          disabled &&
          (mode === "standart"
            ? styles.disabledButton
            : mode === "outlined"
              ? styles.disabledButtonOutlined
              : styles.disabledButtonText),
          disabled && { opacity: 0.8 },
          disabled &&
          (Array.isArray(styleDisabled)
            ? styleDisabled
            : [styleDisabled]
          ).filter(Boolean),
          // Если есть контент (иконка/картинка) и текст, добавляем padding
          (iconName || imageSource) && title
            ? styles.buttonWithIconAndText
            : undefined,
          !disabled && pressed ? styles.pressed : null,
        ];
        return combinedStyles;
      }}
    >
      {/* Фоновая картинка для режима image */}
      {mode === "image" && imageSource && (
        <Image
          source={imageSource}
          style={[
            StyleSheet.absoluteFill,
            { width: "100%", height: "100%", resizeMode: "stretch" },
            imageStyle,
          ]}
        />
      )}

      {/* Левый элемент */}
      {iconPosition === "left" && renderVisualElement("left")}

      {/* Текст кнопки */}
      {title && (
        <Text
          style={[styles.buttonText, textStyle, disabled && styles.disabledText]}
        >
          {title}
        </Text>
      )}

      {/* Правый элемент */}
      {iconPosition === "right" && renderVisualElement("right")}
    </Pressable>
  );
}
