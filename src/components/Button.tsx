import React, { memo } from "react";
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
import ActivityIndicator from "./ActivityIndicator";
import { useTheme } from "../theme/chlibTheme";

/**
 * Режим отображения кнопки.
 * - `'standart'` — залитая кнопка с тенью (по умолчанию)
 * - `'outlined'` — прозрачная кнопка с рамкой
 * - `'text'` — текстовая кнопка без фона и рамки
 * - `'icon'` — кнопка-иконка без отступов и фона
 * - `'image'` — кнопка с фоновым изображением
 */
export type ButtonMode = "text" | "outlined" | "standart" | "icon" | "image";

/**
 * Размер кнопки.
 * - `'small'` — компактная кнопка для рядов на узких экранах
 * - `'medium'` — стандартный размер (по умолчанию)
 * - `'large'` — крупная акцентная кнопка
 */
export type ButtonSize = "small" | "medium" | "large";

/**
 * Пропсы компонента Button.
 */
export interface ButtonProps {
  /** Текст на кнопке. */
  title?: string;

  /** Обработчик нажатия. */
  onPress?: (event: GestureResponderEvent) => void;

  /** Обработчик долгого нажатия. */
  onLongPress?: (event: GestureResponderEvent) => void;

  /** Стили контейнера кнопки (алиас: `style`). */
  buttonStyle?: StyleProp<ViewStyle>;

  /** Стили контейнера кнопки (стандартный проп React Native). */
  style?: StyleProp<ViewStyle>;

  /** Стили текста кнопки. */
  textStyle?: StyleProp<TextStyle>;

  /** Выделяет кнопку активным цветом фона (`theme.colors.button.activeBackground`). */
  isActive?: boolean;

  /** Имя векторной иконки. */
  iconName?: string;

  /** Семейство векторных иконок (например, `'MaterialCommunityIcons'`, `'FontAwesome'`). */
  iconFamily?: string;

  /** Размер иконки (или картинки) в пикселях. */
  iconSize?: number;

  /** Цвет иконки (перекрывает цвет из темы). */
  iconColor?: string;

  /** Источник изображения (для иконки-картинки или фона в `mode="image"`). */
  imageSource?: ImageSourcePropType;

  /** Стили изображения. */
  imageStyle?: StyleProp<ImageStyle>;

  /** Расположение иконки / картинки относительно текста. @default 'left' */
  iconPosition?: "left" | "right";

  /** Отключает кнопку. @default false */
  disabled?: boolean;

  /** Показывает индикатор загрузки и блокирует нажатия. @default false */
  loading?: boolean;

  /** Стили контейнера кнопки в отключённом состоянии. */
  styleDisabled?: StyleProp<ViewStyle>;

  /** Режим отображения кнопки. @default 'standart' */
  mode?: ButtonMode;

  /** Размер кнопки (`'small'` | `'medium'` | `'large'`). @default 'medium' */
  size?: ButtonSize;

  /** Описание для скринридеров (TalkBack / VoiceOver). */
  accessibilityLabel?: string;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Вычисляет размер иконки/картинки по умолчанию в зависимости от режима кнопки.
 */
function getDefaultIconSize(mode: ButtonMode, size: ButtonSize): number {
  if (mode === "icon") {
    return size === "small" ? 28 : size === "large" ? 48 : 40;
  }
  const base =
    mode === "text" ? 18 : mode === "outlined" ? 20 : mode === "standart" ? 22 : 20;
  if (size === "small") return Math.max(14, base - 4);
  if (size === "large") return base + 2;
  return base;
}

/**
 * Универсальный компонент кнопки с поддержкой 5 режимов (`standart`, `outlined`, `text`, `icon`, `image`),
 * иконок, изображений, состояния загрузки (`loading`) и автоматической адаптацией к теме.
 */
function Button({
  title,
  onPress,
  onLongPress,
  buttonStyle,
  style,
  textStyle,
  isActive = false,
  iconName,
  iconFamily,
  iconSize,
  iconColor,
  imageSource,
  imageStyle,
  iconPosition = "left",
  disabled = false,
  loading = false,
  styleDisabled,
  mode = "standart",
  size = "medium",
  accessibilityLabel,
  testID,
}: ButtonProps) {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const finalSize = iconSize ?? getDefaultIconSize(mode, size);

  const sizeContainerStyle: ViewStyle | undefined =
    mode === "icon"
      ? undefined
      : size === "small"
        ? styles.sizeSmall
        : size === "large"
          ? styles.sizeLarge
          : undefined;

  const sizeTextStyle: TextStyle | undefined =
    size === "small"
      ? styles.textSmall
      : size === "large"
        ? styles.textLarge
        : undefined;

  // Если передан свой fontSize в textStyle — пропорционально подстраиваем отступы и minHeight/minWidth,
  // чтобы кнопка не была слишком широкой и высокой вокруг мелкого шрифта (перекрывается явным buttonStyle/style)
  const customFontSize = (StyleSheet.flatten(textStyle) as TextStyle | undefined)
    ?.fontSize;
  const autoFontSizeStyle: ViewStyle | undefined =
    mode !== "icon" && typeof customFontSize === "number" && customFontSize > 0
      ? {
          paddingHorizontal: Math.max(4, Math.round(customFontSize * 0.65)),
          paddingVertical: Math.max(3, Math.round(customFontSize * 0.4)),
          minHeight: Math.max(24, Math.round(customFontSize * 2.2)),
          minWidth: Math.max(24, Math.round(customFontSize * 2.5)),
        }
      : undefined;

  // Цвет текста и иконки по умолчанию зависит от режима кнопки
  const defaultContentColor =
    mode === "standart"
      ? theme.colors.button.containedTextColor
      : mode === "text"
        ? theme.colors.button.textModeTextColor
        : mode === "outlined"
          ? theme.colors.button.outlinedTextColor
          : theme.colors.button.iconColor;

  const disabledContentColor =
    theme.colors.button.disabledTextColor ||
    theme.colors.button.iconDisabledColor;

  // Стили режима кнопки из текущей темы
  const modeStyle: ViewStyle | undefined =
    mode === "standart"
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
            borderColor:
              theme.colors.button.outlinedBorderColor || theme.colors.primary,
          }
        : mode === "text"
          ? styles.textButton
          : mode === "icon"
            ? styles.iconButton
            : styles.imageModeButton;

  // Стили отключённого состояния (сбрасываем elevation на Android)
  const disabledModeStyle: ViewStyle =
    mode === "standart"
      ? {
          backgroundColor: theme.colors.button.disabledBackground,
          borderColor: "transparent",
          borderWidth: 1,
          elevation: 0,
        }
      : mode === "outlined"
        ? {
            backgroundColor: "transparent",
            borderColor:
              theme.colors.button.disabledBorderColor ||
              theme.colors.button.disabledBackground,
            borderWidth: 1,
          }
        : styles.textButton;

  // Вспомогательная функция для рендера индикатора загрузки, иконки или картинки
  const renderVisualElement = (position: "left" | "right") => {
    const marginStyle = title
      ? position === "left"
        ? styles.elementMarginRight
        : styles.elementMarginLeft
      : null;

    if (loading) {
      return (
        <ActivityIndicator
          size={Math.min(finalSize, 22)}
          strokeWidth={2.5}
          color={iconColor || defaultContentColor}
          style={marginStyle}
        />
      );
    }

    if (imageSource && mode !== "image") {
      return (
        <Image
          source={imageSource}
          style={[
            styles.defaultImage,
            { width: finalSize, height: finalSize },
            marginStyle,
            imageStyle,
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
              : iconColor || defaultContentColor
          }
          style={marginStyle}
        />
      );
    }

    return null;
  };

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      onLongPress={onLongPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }): StyleProp<ViewStyle> => [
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
      ]}
    >
      {/* Фоновая картинка для режима image */}
      {mode === "image" && imageSource && (
        <Image
          source={imageSource}
          style={[
            StyleSheet.absoluteFill,
            styles.backgroundImage,
            imageStyle,
          ]}
        />
      )}

      {/* Левый элемент (или спиннер при loading) */}
      {iconPosition === "left" && renderVisualElement("left")}

      {/* Текст кнопки */}
      {title ? (
        <Text
          style={[
            styles.buttonText,
            sizeTextStyle,
            { color: disabled ? disabledContentColor : defaultContentColor },
            textStyle,
            disabled && { color: disabledContentColor },
          ]}
        >
          {title}
        </Text>
      ) : null}

      {/* Правый элемент */}
      {iconPosition === "right" && renderVisualElement("right")}
    </Pressable>
  );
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
