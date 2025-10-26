import React, { useMemo } from "react";
import { View, Text, StyleSheet, ViewStyle, TextStyle } from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface ProgressBarProps {
  /** Текущее значение. Должно быть в диапазоне от 0 до 1. */
  value: number;
  /** Высота прогресс-бара. */
  height?: number;
  /** Цвет активной части. */
  activeColor?: string;
  /** Цвет неактивной части. */
  inactiveColor?: string;
  /** Радиус закругления. */
  borderRadius?: number;
  /** Показывать ли текстовое значение. */
  showValue?: boolean;
  /** Форматтер значения. */
  formatValue?: (progress: number) => string;
  /** Стили контейнера. */
  style?: ViewStyle;
  /** Стили текста. */
  valueTextStyle?: TextStyle;
  /** Дополнительные стили для трека. */
  trackStyle?: ViewStyle;
  /** Дополнительные стили для прогресс-бара. */
  progressStyle?: ViewStyle;
}

export default function ProgressBar({
  value,
  height = 8,
  activeColor,
  inactiveColor,
  borderRadius = 10,
  showValue = false,
  formatValue,
  style,
  valueTextStyle,
  trackStyle,
  progressStyle,
}: ProgressBarProps) {
  const { theme } = useTheme();

  const defaultActiveColor = activeColor || theme.colors.progress.activeColor;
  const defaultInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;

  // Значение уже нормировано, поэтому просто ограничиваем его
  const progress = useMemo(() => {
    return Math.min(Math.max(value, 0), 1);
  }, [value]);

  const valueDisplay = useMemo(() => {
    if (formatValue) {
      return formatValue(progress);
    }
    return `${Math.round(progress * 100)}%`;
  }, [progress, formatValue]);

  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.track,
          {
            backgroundColor: defaultInactiveColor,
            height,
            borderRadius,
          },
          trackStyle,
        ]}
      >
        <View
          style={[
            styles.progress,
            {
              width: `${progress * 100}%`,
              backgroundColor: defaultActiveColor,
              borderRadius,
            },
            progressStyle,
          ]}
        />
      </View>
      {showValue && <Text style={[styles.valueText, valueTextStyle]}>{valueDisplay}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    padding: 5,
  },
  track: {
    width: "100%",
    overflow: "hidden",
  },
  progress: {
    height: "100%",
  },
  valueText: {
    marginTop: 4,
    fontSize: 14,
    color: "#333",
  },
});
