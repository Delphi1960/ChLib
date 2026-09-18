import React from "react";
import {
  View,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  DimensionValue,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface DividerProps {
  title?: string;
  titleStyle?: StyleProp<TextStyle>;
  color?: string;
  textColor?: string;
  width?: DimensionValue;
  height?: DimensionValue; // Изменил тип, так как height может быть "100%"
  thickness?: number; // Толщина линии (задаётся общая для горизонтальной/вертикальной оси)
  position?: "left" | "center" | "right"; // Для vertical это работает как top/center/bottom
  textPosition?: "left" | "center" | "right";
  style?: StyleProp<ViewStyle>;
  vertical?: boolean; // Новый проп
}

export default function Divider({
  title,
  titleStyle,
  color,
  textColor,
  width,
  height,
  thickness,
  position = "center",
  textPosition = "center",
  style,
  vertical = false,
}: DividerProps) {
  const { theme } = useTheme();

  const dividerColor = color || theme.colors.divider || "#424242";
  const dividerTextColor = textColor || theme.colors.text || "#000";

  // Определяем дефолтные размеры в зависимости от ориентации
  const defaultThickness = thickness ?? StyleSheet.hairlineWidth;
  const effectiveWidth = width ?? (vertical ? defaultThickness : "100%");
  const effectiveHeight = height ?? (vertical ? "100%" : defaultThickness);

  // Выравнивание контейнера (alignSelf)
  // Для горизонтального: left=start, right=end
  // Для вертикального (внутри row): left(top)=start, right(bottom)=end
  const alignSelf: "auto" | "flex-start" | "flex-end" | "center" | "stretch" | "baseline" =
    position === "left"
      ? "flex-start"
      : position === "right"
        ? "flex-end"
        : "center";

  // Выравнивание содержимого (линий и текста) внутри контейнера
  const justifyContent: "flex-start" | "center" | "flex-end" =
    textPosition === "left"
      ? "flex-start"
      : textPosition === "right"
        ? "flex-end"
        : "center";

  // Направление главной оси
  const flexDirection = vertical ? "column" : "row";

  // Отступы для текста (если вертикально — отступы сверху/снизу, иначе слева/справа)
  const textMarginStyle = vertical
    ? { marginVertical: 8 }
    : { marginHorizontal: 8 };

  // Стиль самой линии (размер поперек оси)
  // Если vertical: ширина фиксирована (defaultThickness), высота гибкая (flex: 1)
  // Если horizontal: высота фиксирована (defaultThickness), ширина гибкая (flex: 1)
  const lineStyle = vertical
    ? { width: defaultThickness, backgroundColor: dividerColor, flex: 1 }
    : { height: defaultThickness, backgroundColor: dividerColor, flex: 1 };

  return (
    <View
      style={[
        styles.container,
        {
          alignSelf,
          flexDirection,
          width: vertical ? effectiveWidth : effectiveWidth, // Размеры контейнера
          height: vertical ? effectiveHeight : undefined, // Высота контейнера важна для вертикального режима
        },
        style,
      ]}
    >
      {title ? (
        <View
          style={[styles.content, { flexDirection, justifyContent, flex: 1 }]}
        >
          {/* Первая линия (левая или верхняя) */}
          {textPosition !== "left" && <View style={lineStyle} />}

          {/* Текст */}
          <Text
            style={[
              styles.text,
              textMarginStyle,
              { color: dividerTextColor },
              titleStyle,
            ]}
          >
            {title}
          </Text>

          {/* Вторая линия (правая или нижняя) */}
          {textPosition !== "right" && <View style={lineStyle} />}
        </View>
      ) : (
        // Просто линия без текста
        <View
          style={{
            backgroundColor: dividerColor,
            width: effectiveWidth,
            height: effectiveHeight,
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // marginVertical удалил отсюда, так как для вертикального дивайдера может понадобиться marginHorizontal
    // Лучше управлять внешними отступами через props style
  },
  content: {
    alignItems: "center", // Центрирует текст поперек линии
    width: "100%",
    height: "100%",
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
  },
});
