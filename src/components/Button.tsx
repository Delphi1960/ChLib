import React from "react";
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle, GestureResponderEvent, StyleProp } from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";

type Props = {
  title?: string;
  onPress: (event: GestureResponderEvent) => void;
  buttonStyle?: ViewStyle | ViewStyle[];
  textStyle?: TextStyle | TextStyle[];
  isActive?: boolean;
  iconName?: string;
  iconFamily?: string;
  iconSize?: number;
  iconColor?: string;
  iconPosition?: "left" | "right";
  disabled?: boolean;
  styleDisabled?: ViewStyle | ViewStyle[];
  mode?: "text" | "outlined" | "standart" | "icon";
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
  iconPosition = "left",
  disabled = false,
  styleDisabled,
  mode = "standart", // <-- по умолчанию
}: Props) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    baseButton: {
      margin: 5,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 10,
      alignItems: "center",
      justifyContent: "center",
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
      borderColor: theme.colors.button.outlinedBorderColor || theme.colors.primary,
    },

    iconButton: {
      backgroundColor: "transparent",
      margin: 0,
      borderRadius: 0,
      paddingVertical: 0,
      paddingHorizontal: 0,
      minWidth: 10,
    },
    // Для стандартных и обводных кнопок
    disabledButton: {
      backgroundColor: theme.colors.button.disabledBackground,
      borderColor: "white",
      borderWidth: 1,
    },
    // Для текстовых и иконковых кнопок
    disabledButton1: {
      backgroundColor: "transparent",
    },

    buttonWithIconAndText: {
      paddingHorizontal: 5,
    },

    pressed: {
      opacity: 0.7,
      transform: [{ scale: 0.98 }],
    },

    iconMarginRight: {
      marginRight: 4,
    },

    iconMarginLeft: {
      marginLeft: 4,
    },

    buttonText: {
      fontSize: 16,
      fontWeight: "600",
      textAlign: "center",
      color:
        mode === "text"
          ? theme.colors.button.textModeTextColor
          : mode === "outlined"
          ? theme.colors.button.outlinedTextColor
          : theme.colors.button.containedTextColor,
    },

    buttonActiveBackground: {
      backgroundColor: theme.colors.button.activeBackground,
    },
  });

  const defaultIconSize = (() => {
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
        return 20; // любой другой неизвестный режим
    }
  })();

  const finalIconSize = iconSize ?? defaultIconSize;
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
          disabled
            ? mode === "standart" || mode === "outlined"
              ? styles.disabledButton
              : styles.disabledButton1
            : null,
          ...(Array.isArray(buttonStyle) ? buttonStyle : [buttonStyle]).filter(Boolean),
          isActive && styles.buttonActiveBackground,
          iconName && title ? styles.buttonWithIconAndText : undefined,
          !disabled && pressed ? styles.pressed : null,
        ];
        return combinedStyles;
      }}
    >
      {iconName && iconPosition === "left" && (
        <Icon
          name={iconName}
          family={iconFamily}
          size={finalIconSize}
          color={disabled ? theme.colors.button.iconDisabledColor : iconColor || theme.colors.button.iconColor}
          style={title ? styles.iconMarginRight : null}
        />
      )}

      {title && <Text style={[styles.buttonText, textStyle]}>{title}</Text>}

      {iconName && iconPosition === "right" && (
        <Icon
          name={iconName}
          family={iconFamily}
          size={finalIconSize}
          color={disabled ? theme.colors.button.iconDisabledColor : iconColor || theme.colors.button.iconColor}
          style={title ? styles.iconMarginLeft : null}
        />
      )}
    </Pressable>
  );
}
