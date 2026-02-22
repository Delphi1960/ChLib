import React, { useState, useCallback } from "react";
import { Pressable, Text, View, ViewStyle, TextStyle, GestureResponderEvent, StyleSheet } from "react-native";
import Icon, { IconFamilyType } from "./Icon";

export interface ButtonSwitchProps {
  onPress: () => void;
  onLongPress?: (event: GestureResponderEvent) => void;
  iconOffFamily?: IconFamilyType;
  nameIconOff?: string; // теперь опционально
  colorIconOff?: string;
  textIconOff?: string;
  textOffStyle?: TextStyle;
  iconOnFamily?: IconFamilyType;
  nameIconOn: string;
  colorIconOn?: string;
  textIconOn?: string;
  textOnStyle?: TextStyle;
  sizeIcon?: number;
  pressed?: boolean; // внешний контролируемый режим
  buttonStyle?: ViewStyle | ViewStyle[];
}

export default function ButtonSwitch({
  onPress,
  onLongPress,
  iconOffFamily,
  nameIconOff,
  colorIconOff = "#888",
  textIconOff = "",
  textOffStyle,
  iconOnFamily,
  nameIconOn,
  colorIconOn = "#2196f3",
  textIconOn = "",
  textOnStyle,
  sizeIcon = 40,
  pressed: pressedProp,
  buttonStyle,
}: ButtonSwitchProps) {
  // Локальное состояние только если pressed не передан
  const [internalPressed, setInternalPressed] = useState<boolean>(false);

  // Если передан pressed → используем его, иначе берём локальное состояние
  const isPressed = pressedProp ?? internalPressed;

  const handlePress = useCallback(() => {
    if (pressedProp === undefined) {
      // Неконтролируемый режим → переключаем локальное состояние
      setInternalPressed((prev) => !prev);
    }
    onPress();
  }, [onPress, pressedProp]);

  return (
    <Pressable
      onPress={handlePress}
      onLongPress={onLongPress}
      style={({ pressed }) => [styles.button, buttonStyle, pressed && styles.pressed]}
    >
      <View style={styles.content}>
        <Icon
          family={isPressed ? iconOnFamily : iconOffFamily || iconOnFamily}
          name={isPressed ? nameIconOn : nameIconOff || nameIconOn}
          size={sizeIcon}
          color={isPressed ? colorIconOn : colorIconOff}
        />
        {(textIconOff || textIconOn) && (
          <Text style={[styles.text, isPressed ? textOnStyle : textOffStyle]}>
            {isPressed ? textIconOn : textIconOff || textIconOn}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: "row",
    alignItems: "center",
    padding: 4,
    borderRadius: 8,
    // backgroundColor: 'yellow',
  },
  pressed: {
    opacity: 0.7,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 12,
    color: "#000",
    marginTop: -3,
  },
});
