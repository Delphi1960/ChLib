import React from "react";
import { View, Text, StyleSheet, StyleProp, ViewStyle, TextStyle, DimensionValue, FlexAlignType } from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface DividerProps {
  title?: string; // Текст на разделителе
  titleStyle?: StyleProp<TextStyle>; // Стили для текста
  color?: string; // Цвет линии
  textColor?: string; // Цвет текста
  width?: DimensionValue; // Ширина линии
  height?: number; // Толщина линии
  position?: "left" | "center" | "right"; // Позиция всей линии
  textPosition?: "left" | "center" | "right"; // Позиция текста внутри линии
  style?: StyleProp<ViewStyle>; // Доп. стили контейнера
}

export default function Divider({
  title,
  titleStyle,
  color,
  textColor,
  width = "100%",
  height = StyleSheet.hairlineWidth,
  position = "center",
  textPosition = "center",
  style,
}: DividerProps) {
  const { theme } = useTheme();

  const dividerColor = color || theme.colors.divider || "#ccc";
  const dividerTextColor = textColor || theme.colors.text || "#000";

  // alignSelf должен быть строго типизирован
  const alignSelf: FlexAlignType | "auto" =
    position === "left" ? "flex-start" : position === "right" ? "flex-end" : "center";

  // justifyContent для текста
  const justifyContent: "flex-start" | "center" | "flex-end" =
    textPosition === "left" ? "flex-start" : textPosition === "right" ? "flex-end" : "center";

  return (
    <View style={[styles.container, { alignSelf, width }, style]}>
      {title ? (
        <View style={[styles.content, { justifyContent }]}>
          {/* Левая линия */}
          {textPosition !== "left" && <View style={[styles.line, { backgroundColor: dividerColor, height }]} />}
          {/* Текст */}
          <Text style={[styles.text, { color: dividerTextColor }, titleStyle]}>{title}</Text>
          {/* Правая линия */}
          {textPosition !== "right" && <View style={[styles.line, { backgroundColor: dividerColor, height }]} />}
        </View>
      ) : (
        <View style={[styles.line, { backgroundColor: dividerColor, height, flex: 1 }]} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  line: {
    flex: 1,
  },
  text: {
    marginHorizontal: 8,
    fontSize: 14,
    fontWeight: "500",
  },
});
