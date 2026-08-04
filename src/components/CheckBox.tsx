// CheckBox.tsx
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from "react-native";
import Icon from "./Icon";
import { useTheme } from "../theme/chlibTheme";

interface CheckBoxProps {
  checked: boolean;
  onPress: (event: GestureResponderEvent) => void;
  label?: string;
  containerStyle?: ViewStyle | ViewStyle[];
  type?: "radio" | "checkbox";
  boxStyle?: ViewStyle | ViewStyle[];
  labelStyle?: TextStyle | TextStyle[];
  checkedIconName?: string;
  uncheckedIconName?: string;
  iconFamily?: string;
  iconSize?: number;
  iconColor?: string; // может перекрыть цвет темы
  disabled?: boolean;
  styleDisabled?: ViewStyle | ViewStyle[];
  disabledLabelStyle?: TextStyle | TextStyle[];
}

export default function CheckBox({
  checked,
  onPress,
  label,
  containerStyle,
  type = "checkbox",
  boxStyle,
  labelStyle,
  checkedIconName = type === "radio" ? "radiobox-marked" : "checkbox-marked",
  uncheckedIconName = type === "radio"
    ? "radiobox-blank"
    : "checkbox-blank-outline",
  iconFamily = "MaterialDesignIcons",
  iconSize = 24,
  iconColor,
  disabled = false,
  styleDisabled,
  disabledLabelStyle,
}: CheckBoxProps) {
  const { theme } = useTheme(); // достаём тему

  const handlePress = (event: GestureResponderEvent) => {
    if (!disabled) onPress(event);
  };

  const currentIconName = checked ? checkedIconName : uncheckedIconName;
  const currentIconColor = disabled
    ? theme.colors.checkbox.disabledColor
    : iconColor ||
      (checked
        ? theme.colors.checkbox.checkedColor
        : theme.colors.checkbox.uncheckedColor);

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }: { pressed: boolean }) => [
        styles.container,
        containerStyle,
        disabled && (styleDisabled || styles.defaultDisabledStyle),
        !disabled && pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.box,
          {
            borderColor: theme.colors.checkbox.borderColor,
          },
          boxStyle,
        ]}
      >
        <Icon
          name={currentIconName}
          family={iconFamily}
          size={iconSize}
          color={currentIconColor}
        />
      </View>
      {label && (
        <Text
          style={[
            styles.label,
            {
              color: disabled
                ? theme.colors.checkbox.disabledColor
                : theme.colors.checkbox.labelColor,
            },
            labelStyle,
            disabled && disabledLabelStyle,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    paddingVertical: 10,
  },
  box: {
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  label: {
    fontSize: 16,
  },
  pressed: {
    opacity: 0.7,
  },
  defaultDisabledStyle: {
    opacity: 0.6,
  },
});
