import React, { memo, useMemo, useState } from "react";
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
import LinearGradient from "./LinearGradient";

/**
 * Значение размера или отступа в пикселях либо в процентах от базового размера (например, `20` или `'8%'`).
 */
export type ProgressBarSizeValue = number | `${number}%`;

/**
 * Преобразует число или процентную строку (`'8%'`) в пиксели относительно `referenceSize`.
 */
function resolveSizeValue(
  value: ProgressBarSizeValue | undefined,
  referenceSize: number,
  fallback: number
): number {
  if (value === undefined) return fallback;
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : fallback;
  }
  if (typeof value === "string" && value.endsWith("%")) {
    const pct = parseFloat(value);
    return Number.isFinite(pct) ? (pct / 100) * referenceSize : fallback;
  }
  return fallback;
}

export interface ProgressBarProps {
  /**
   * Режим отображения прогресса.
   * @default 'bar'
   */
  mode?: "bar" | "circle";

  /**
   * Минимальное значение диапазона.
   * @default 0
   */
  min?: number;

  /**
   * Максимальное значение диапазона.
   * @default 1
   */
  max?: number;

  /**
   * Текущее значение прогресса.
   * Если min и max не заданы, должно быть в диапазоне от 0 до 1.
   */
  value: number;

  /**
   * Общая высота компонента (включая рамку/фон).
   * Для `mode="circle"` задаёт диаметр круга.
   * @default 8
   */
  height?: number;

  /**
   * Высота внутренней заливки (прогресса) в пикселях или процентах от `height` (например, `18` или `'75%'`).
   * - Если не указано: равна `height` (100% высоты).
   * - Если меньше `height`: полоса будет уже и автоматически отцентрована по вертикали.
   * Полезно для эффекта "жидкости внутри трубки".
   * Для `mode="circle"` задаёт толщину кольца.
   */
  fillHeight?: ProgressBarSizeValue;

  /**
   * Отступ слева для трека в пикселях или процентах от ширины полосы
   * (например, `30` или `'9%'` — адаптивно для `trackImage` с рамкой на любых экранах).
   * @default 0
   */
  trackPaddingLeft?: ProgressBarSizeValue;

  /**
   * Отступ справа для трека в пикселях или процентах от ширины полосы
   * (например, `20` или `'6%'` — адаптивно для `trackImage` с рамкой на любых экранах).
   * @default 0
   */
  trackPaddingRight?: ProgressBarSizeValue;

  /**
   * Цвет активной полосы (прогресса).
   * Отрисовывается на САМОМ НИЖНЕМ слое (Слой 1).
   */
  activeColor?: string;

  /**
   * Опциональная градиентная заливка активной полосы (`mode="bar"`, массив из 2+ цветов).
   */
  fillGradient?: string[];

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
   * По умолчанию `0` при наличии `trackImage`, иначе `height / 2`.
   */
  borderRadius?: number;

  /**
   * Флаг отображения текстового значения под баром (или по центру круга).
   * @default false
   */
  showValue?: boolean;

  /**
   * Отключённое (неактивное) состояние — делает индикатор полупрозрачным.
   * @default false
   */
  disabled?: boolean;

  /**
   * Функция для форматирования текста значения.
   * Пример: `(val) => val.toFixed(1)`
   */
  formatValue?: (value: number) => string;

  /** Стили внешнего контейнера. */
  style?: StyleProp<ViewStyle>;
  /** Стили текста значения. */
  valueTextStyle?: StyleProp<TextStyle>;
  /** Стили самого трека (контейнера полосы). */
  trackStyle?: StyleProp<ViewStyle>;
  /** Стили контейнера заливки. */
  progressStyle?: StyleProp<ViewStyle>;
  /** Аналог progressStyle (для совместимости со Slider). */
  fillStyle?: StyleProp<ViewStyle>;

  /**
   * Изображение рамки/трека.
   * Отрисовывается на САМОМ ВЕРХНЕМ слое (Слой 3).
   * Должно быть PNG с прозрачностью, чтобы сквозь него была видна заливка.
   */
  trackImage?: ImageSourcePropType;
  /** Стили изображения рамки/трека. */
  trackImageStyle?: StyleProp<ImageStyle>;

  /**
   * Изображение текстуры заливки.
   * Отрисовывается внутри контейнера прогресса (Слой 1).
   */
  fillImage?: ImageSourcePropType;
  /** Стили изображения текстуры заливки. */
  fillImageStyle?: StyleProp<ImageStyle>;

  /** Общие стили для изображений (resizeMode и т.д.). */
  imageStyle?: StyleProp<ImageStyle>;

  /** Описание для скринридеров. */
  accessibilityLabel?: string;

  /** Идентификатор для тестирования. */
  testID?: string;
}

function ProgressBar({
  mode = "bar",
  min = 0,
  max = 1,
  value,
  height = 8,
  fillHeight,
  trackPaddingLeft = 0,
  trackPaddingRight = 0,
  activeColor,
  fillGradient,
  inactiveColor,
  overlayColor,
  borderRadius,
  showValue = false,
  disabled = false,
  formatValue,
  style,
  valueTextStyle,
  trackStyle,
  progressStyle,
  fillStyle,
  trackImage,
  trackImageStyle,
  fillImage,
  fillImageStyle,
  imageStyle,
  accessibilityLabel,
  testID,
}: ProgressBarProps) {
  const { theme } = useTheme();
  const [barWidth, setBarWidth] = useState(0);

  // Определение цветов с фоллбэком на тему
  const finalActiveColor = activeColor || theme.colors.progress.activeColor;
  const finalInactiveColor =
    inactiveColor || theme.colors.progress.inactiveColor;

  // Безопасная нормализация значения (защита от NaN / Infinity)
  const clampedValue = useMemo(() => {
    const safeMin = Number.isFinite(min) ? min : 0;
    const safeMax = Number.isFinite(max) ? max : 1;
    const safeValue = Number.isFinite(value) ? value : safeMin;
    if (safeMax <= safeMin) return safeMin;
    return Math.min(Math.max(safeValue, safeMin), safeMax);
  }, [value, min, max]);

  const percent = useMemo(() => {
    const range = max - min;
    if (!Number.isFinite(range) || range <= 0) return 0;
    return (clampedValue - min) / range;
  }, [clampedValue, min, max]);

  // Форматирование текста
  const valueDisplay = useMemo(() => {
    if (formatValue) {
      return formatValue(clampedValue);
    }
    return `${Math.round(percent * 100)}%`;
  }, [percent, clampedValue, formatValue]);

  const handleLayout = (e: LayoutChangeEvent) => {
    setBarWidth(e.nativeEvent.layout.width);
  };

  if (mode === "circle") {
    const size = Math.max(1, height);
    const strokeWidth = resolveSizeValue(
      fillHeight,
      size,
      Math.max(2, size / 10)
    );
    const radius = size / 2;

    const rightRotation = Math.min(percent * 360, 180);
    const leftRotation = Math.max(0, percent * 360 - 180);

    return (
      <View
        testID={testID}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={accessibilityLabel}
        accessibilityValue={{ min, max, now: clampedValue }}
        accessibilityState={{ disabled }}
        style={[
          styles.circleContainer,
          { width: size, height: size },
          disabled && styles.disabled,
          style,
        ]}
      >
        {/* Базовое фоновое кольцо */}
        <View
          style={[
            styles.circleBase,
            {
              width: size,
              height: size,
              borderRadius: radius,
              borderWidth: strokeWidth,
              borderColor: finalInactiveColor,
            },
            trackStyle,
          ]}
        />

        {/* Правая половина дуги (0° - 180°) */}
        {rightRotation > 0 && (
          <View
            style={[
              styles.halfMask,
              { left: size / 2, width: size / 2, height: size },
            ]}
          >
            <View
              style={[
                styles.circleRotator,
                {
                  left: -size / 2,
                  width: size,
                  height: size,
                  transform: [{ rotate: `${rightRotation}deg` }],
                },
              ]}
            >
              <View
                style={[
                  styles.halfMask,
                  { left: 0, width: size / 2, height: size },
                ]}
              >
                <View
                  style={[
                    styles.circleRing,
                    {
                      left: 0,
                      width: size,
                      height: size,
                      borderRadius: radius,
                      borderWidth: strokeWidth,
                      borderColor: finalActiveColor,
                    },
                    progressStyle,
                    fillStyle,
                  ]}
                />
              </View>
            </View>
          </View>
        )}

        {/* Левая половина дуги (180° - 360°) — рендерится только когда прогресс > 50%; +1px перекрытие убирает шов */}
        {leftRotation > 0 && (
          <View
            style={[
              styles.halfMask,
              { left: 0, width: size / 2 + 1, height: size },
            ]}
          >
            <View
              style={[
                styles.circleRotator,
                {
                  left: 0,
                  width: size,
                  height: size,
                  transform: [{ rotate: `${leftRotation}deg` }],
                },
              ]}
            >
              <View
                style={[
                  styles.halfMask,
                  { left: size / 2, width: size / 2, height: size },
                ]}
              >
                <View
                  style={[
                    styles.circleRing,
                    {
                      left: -size / 2,
                      width: size,
                      height: size,
                      borderRadius: radius,
                      borderWidth: strokeWidth,
                      borderColor: finalActiveColor,
                    },
                    progressStyle,
                    fillStyle,
                  ]}
                />
              </View>
            </View>
          </View>
        )}

        {showValue && (
          <Text
            style={[
              styles.circleValueText,
              { color: theme.colors.text },
              valueTextStyle,
            ]}
          >
            {valueDisplay}
          </Text>
        )}
      </View>
    );
  }

  const resolvedPaddingLeft = resolveSizeValue(trackPaddingLeft, barWidth, 0);
  const resolvedPaddingRight = resolveSizeValue(trackPaddingRight, barWidth, 0);
  const effectiveWidth = Math.max(
    0,
    barWidth - resolvedPaddingLeft - resolvedPaddingRight
  );
  const activeH = resolveSizeValue(fillHeight, height, height);
  const inactiveHeight = trackImage ? activeH : height;
  const resolvedBorderRadius = borderRadius ?? (trackImage ? 0 : height / 2);
  const fillBorderRadius = Math.min(resolvedBorderRadius, activeH / 2);
  const useGradient = Boolean(fillGradient && fillGradient.length >= 2);

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min, max, now: clampedValue }}
      accessibilityState={{ disabled }}
      style={[styles.container, disabled && styles.disabled, style]}
    >
      <View onLayout={handleLayout} style={[styles.trackContainer, { height }]}>
        {/* --- СЛОЙ 1: ФОН (Нижний) --- */}
        <View
          style={[
            styles.layer,
            {
              left: resolvedPaddingLeft,
              width: effectiveWidth,
              backgroundColor: finalInactiveColor,
              height: inactiveHeight,
              borderRadius: trackImage ? fillBorderRadius : resolvedBorderRadius,
              top: "50%",
              marginTop: -inactiveHeight / 2,
            },
            trackStyle,
          ]}
        />

        {/* --- СЛОЙ 2: АКТИВНАЯ ЗАЛИВКА --- */}
        <View
          style={[
            styles.layer,
            {
              left: resolvedPaddingLeft,
              width: percent * effectiveWidth,
              height: activeH,
              backgroundColor: useGradient ? "transparent" : finalActiveColor,
              borderRadius: fillBorderRadius,
              top: "50%",
              marginTop: -activeH / 2,
            },
            progressStyle,
            fillStyle,
          ]}
        >
          {useGradient && barWidth > 0 && (
            <LinearGradient
              colors={fillGradient!}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ width: effectiveWidth, height: activeH }}
            />
          )}
          {fillImage && barWidth > 0 && (
            <Image
              source={fillImage}
              style={[
                styles.imageFull,
                { width: effectiveWidth }, // Растягиваем текстуру на полную ширину эффективного трека
                imageStyle,
                fillImageStyle,
              ]}
              resizeMode="stretch"
            />
          )}
        </View>

        {/* --- СЛОЙ 3: ВУАЛЬ (Middle) --- */}
        {overlayColor && (
          <View
            style={[
              styles.layer,
              {
                left: resolvedPaddingLeft,
                width: effectiveWidth,
                backgroundColor: overlayColor,
                height,
                borderRadius: resolvedBorderRadius,
                top: "50%",
                marginTop: -height / 2,
              },
            ]}
          />
        )}

        {/* --- СЛОЙ 4: РАМКА/ТРЕК (Top) --- */}
        {trackImage && (
          <Image
            source={trackImage}
            style={[styles.imageFull, imageStyle, trackImageStyle]}
            resizeMode="stretch"
          />
        )}
      </View>

      {showValue && (
        <Text
          style={[
            styles.valueText,
            { color: theme.colors.text },
            valueTextStyle,
          ]}
        >
          {valueDisplay}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 5,
  },
  disabled: {
    opacity: 0.45,
  },
  trackContainer: {
    width: "100%",
    justifyContent: "center",
  },
  layer: {
    position: "absolute",
    overflow: "hidden",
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
  },
  circleContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  circleBase: {
    position: "absolute",
  },
  halfMask: {
    position: "absolute",
    overflow: "hidden",
  },
  circleRotator: {
    position: "absolute",
  },
  circleRing: {
    position: "absolute",
  },
  circleValueText: {
    fontSize: 14,
    fontWeight: "600",
    position: "absolute",
  },
});

export default memo(ProgressBar);
