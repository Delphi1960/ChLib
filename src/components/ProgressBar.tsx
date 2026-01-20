import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  LayoutChangeEvent,
  Image,
  ImageSourcePropType,
  ImageStyle,
  StyleProp,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface ProgressBarProps {
  /**
   * Текущее значение прогресса.
   * Должно быть в диапазоне от 0 до 1.
   */
  value: number;

  /**
   * Общая высота компонента (включая рамку/фон).
   * @default 8
   */
  height?: number;

  /**
   * Высота внутренней заливки (прогресса).
   * - Если не указано: равна `height` (100% высоты).
   * - Если меньше `height`: полоса будет уже и автоматически отцентрована по вертикали.
   * Полезно для эффекта "жидкости внутри трубки".
   */
  fillHeight?: number;

  /**
   * Цвет активной полосы (прогресса).
   * Отрисовывается на САМОМ НИЖНЕМ слое (Слой 1).
   */
  activeColor?: string;

  /**
   * Цвет фона трека (пустой части).
   * Отрисовывается под всем компонентом.
   */
  inactiveColor?: string;

  /**
   * Цвет "вуали" (тонировки).
   * Отрисовывается на СРЕДНЕМ слое (Слой 2):
   * - Поверх активной заливки (`activeColor`).
   * - Но ПОД рамкой (`trackImage`).
   *
   * Если не задан, слой вуали не отрисовывается.
   */
  overlayColor?: string;

  /**
   * Радиус закругления краев всего компонента.
   * @default height / 2
   */
  borderRadius?: number;

  /**
   * Флаг отображения текстового значения под баром.
   * @default false
   */
  showValue?: boolean;

  /**
   * Функция для форматирования текста значения.
   * Пример: `(val) => val.toFixed(1)`
   */
  formatValue?: (progress: number) => string;

  /** Стили внешнего контейнера. */
  style?: StyleProp<ViewStyle>;
  /** Стили текста значения. */
  valueTextStyle?: StyleProp<TextStyle>;
  /** Стили самого трека (контейнера полосы). */
  trackStyle?: StyleProp<ViewStyle>;
  /** Стили контейнера заливки. */
  progressStyle?: StyleProp<ViewStyle>;

  /**
   * Изображение рамки/трека.
   * Отрисовывается на САМОМ ВЕРХНЕМ слое (Слой 3).
   * Должно быть PNG с прозрачностью, чтобы сквозь него была видна заливка.
   */
  trackImage?: ImageSourcePropType;

  /**
   * Изображение текстуры заливки.
   * Отрисовывается внутри контейнера прогресса (Слой 1).
   */
  fillImage?: ImageSourcePropType;

  /** Общие стили для изображений (resizeMode и т.д.). */
  imageStyle?: StyleProp<ImageStyle>;
}

export default function ProgressBar({
  value,
  height = 8,
  fillHeight,
  activeColor,
  inactiveColor,
  overlayColor,
  borderRadius = height / 2,
  showValue = false,
  formatValue,
  style,
  valueTextStyle,
  trackStyle,
  progressStyle,
  trackImage,
  fillImage,
  imageStyle,
}: ProgressBarProps) {
  const { theme } = useTheme();
  const [barWidth, setBarWidth] = useState(0);

  // Определение цветов с фоллбэком на тему
  const finalActiveColor = activeColor || theme.colors.progress.activeColor;
  const finalInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;

  // Примечание: finalOverlayColor убрали, используем overlayColor напрямую в рендере

  // Нормализация значения 0..1
  const progress = useMemo(() => {
    return Math.min(Math.max(value, 0), 1);
  }, [value]);

  // Форматирование текста
  const valueDisplay = useMemo(() => {
    if (formatValue) {
      return formatValue(progress);
    }
    return `${Math.round(progress * 100)}%`;
  }, [progress, formatValue]);

  const handleLayout = (e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  };

  return (
    <View style={[styles.container, style]}>
      <View
        onLayout={handleLayout}
        style={[
          styles.track,
          {
            backgroundColor: finalInactiveColor, // Базовый фон
            height,
            borderRadius,
          },
          trackStyle,
        ]}
      >
        {/* --- СЛОЙ 1: АКТИВНАЯ ЗАЛИВКА (Bottom) --- */}
        {/* Находится в потоке (не absolute), чтобы работать с justifyContent родителя */}
        <View
          style={[
            styles.progressContainer,
            {
              width: `${progress * 100}%`,
              height: fillHeight ?? "100%", // Если fillHeight не задан, занимаем всю высоту
              backgroundColor: finalActiveColor,
              borderRadius,
            },
            progressStyle,
          ]}
        >
          {fillImage && barWidth > 0 && (
            <Image
              source={fillImage}
              style={[
                styles.imageFull,
                { width: barWidth, height: "100%" }, // Растягиваем текстуру на полную ширину трека
                imageStyle,
              ]}
              resizeMode="stretch"
            />
          )}
        </View>

        {/* --- СЛОЙ 2: ВУАЛЬ (Middle) --- */}
        {/* Накрывает заливку, создавая эффект "стекла" или затемнения. */}
        {/* Рендерится ТОЛЬКО если задан overlayColor */}
        {overlayColor && <View style={[StyleSheet.absoluteFill, { backgroundColor: overlayColor, borderRadius }]} />}

        {/* --- СЛОЙ 3: РАМКА/ТРЕК (Top) --- */}
        {/* Рамка лежит поверх всего. Прозрачные области покажут заливку под ней */}
        {trackImage && (
          <Image
            source={trackImage}
            style={[StyleSheet.absoluteFill, styles.imageFull, imageStyle]}
            resizeMode="stretch"
          />
        )}
      </View>

      {showValue && <Text style={[styles.valueText, valueTextStyle]}>{valueDisplay}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 5,
  },
  track: {
    width: "100%",
    overflow: "hidden", // Обрезаем контент по границам скругления
    justifyContent: "center", // Центрируем полосу заливки по вертикали (если fillHeight < height)
  },
  progressContainer: {
    overflow: "hidden", // Маска для текстуры внутри заливки
  },
  imageFull: {
    position: "absolute",
    left: 0,
    top: 0,
    width: "100%",
    height: "100%",
  },
  valueText: {
    marginTop: 4,
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
});
