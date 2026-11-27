import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
  StyleProp,
  ViewStyle,
  TextStyle,
  Image,
  ImageSourcePropType,
  ImageStyle,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

/**
 * Пропсы компонента Slider.
 */
export interface SliderProps {
  /**
   * Минимальное значение диапазона.
   * @default 0
   */
  min?: number;

  /**
   * Максимальное значение диапазона.
   * @default 100
   */
  max?: number;

  /**
   * Шаг изменения значения.
   * Если `<= 0`, значение меняется плавно без квантования.
   * @default 1
   */
  step?: number;

  /**
   * Текущее значение слайдера (управляемое извне).
   * @default 0
   */
  value?: number;

  /**
   * Блокирует взаимодействие пользователя со слайдером.
   * Если `true`:
   * 1. Слайдер НЕ реагирует на нажатия и свайпы.
   * 2. Слайдер ПРОДОЛЖАЕТ обновляться при изменении пропа `value` (например, от плеера).
   * 3. Компонент становится полупрозрачным (`opacity: 0.5`).
   * @default false
   */
  disabled?: boolean;

  /**
   * Функция для форматирования значения в текстовом блоке под слайдером.
   * Пример: `(val) => val.toFixed(1) + ' сек'`
   */
  formatValue?: (progress: number) => string;

  /**
   * Функция для форматирования значений на шкале (тики).
   */
  formatScale?: (progress: number) => string;

  /**
   * Вызывается при каждом изменении значения (во время перетаскивания или клика).
   * Используйте для обновления UI в реальном времени.
   */
  onChange?: (val: number) => void;

  /**
   * Вызывается только когда пользователь отпустил ползунок или закончил клик.
   * Используйте для "тяжелых" действий (например, `seekTo` в плеере).
   */
  onChangeEnd?: (val: number) => void;

  /** Вызывается при начале перетаскивания или клика. */
  onStart?: (val: number) => void;

  /** Вызывается при завершении перетаскивания (аналог `onChangeEnd`). */
  onFinish?: (val: number) => void;

  /** Отступ слева для трека в пикселях (полезно, если `trackImage` имеет рамку). @default 0 */
  trackPaddingLeft?: number;

  /** Отступ справа для трека в пикселях (полезно, если `trackImage` имеет рамку). @default 0 */
  trackPaddingRight?: number;

  // --- ЦВЕТА ---

  /**
   * Цвет активной части трека (СЛЕВА от ползунка).
   * Отрисовывается на Слое 2 (под картинкой, но поверх фона).
   */
  activeColor?: string;

  /**
   * Цвет неактивной части трека (ФОН всего компонента).
   * Отрисовывается на Слое 1 (самый нижний).
   */
  inactiveColor?: string;

  /**
   * Цвет "вуали" (затемнения) СПРАВА от ползунка.
   * Отрисовывается на Слое 4 (поверх картинки).
   * Используйте полупрозрачный цвет (например, `"rgba(0,0,0,0.5)"`),
   * чтобы затемнить "непройденную" часть картинки.
   * @default 'transparent'
   */
  overlayColor?: string;

  /**
   * Цвет самого ползунка (кружка).
   * Если задан `thumbImage`, по умолчанию становится `'transparent'`.
   */
  thumbColor?: string;

  // --- РАЗМЕРЫ ---

  /** Размер ползунка (диаметр кружка или размер картинки) в пикселях. @default 25 */
  thumbSize?: number;

  /**
   * Общая высота трека (контейнера/фона/рамки) в пикселях.
   * @default 10
   */
  trackHeight?: number;

  /**
   * Высота активной линии заливки (слева).
   * - Если не задано: равна `trackHeight`.
   * - Если меньше `trackHeight`: полоса будет тоньше и автоматически отцентрована по вертикали.
   * Полезно для эффекта "жидкости внутри трубки" или тонкого прогресса внутри толстой рамки.
   */
  fillHeight?: number;

  // --- ИЗОБРАЖЕНИЯ ---

  /**
   * Изображение всего трека (рамка, текстура, градиент).
   * Лежит на Слое 3 (поверх цветов, но под вуалью).
   * Должно быть PNG с прозрачностью, если вы хотите видеть `activeColor` под ним.
   */
  trackImage?: ImageSourcePropType;
  /** Стили изображения трека. */
  trackImageStyle?: StyleProp<ImageStyle>;

  /**
   * Изображение для ползунка (вместо стандартного кружка).
   */
  thumbImage?: ImageSourcePropType;
  /** Стили изображения ползунка. */
  thumbImageStyle?: StyleProp<ImageStyle>;

  // --- НАСТРОЙКИ ОТОБРАЖЕНИЯ ---

  /** Показывать ли текущее значение текстом под слайдером. @default false */
  showCurrentValue?: boolean;
  /** Показывать ли шкалу с делениями над слайдером. @default false */
  showScale?: boolean;
  /** Количество делений на шкале. @default 5 */
  tickCount?: number;

  /** Стиль для активной части трека (заливки). */
  fillStyle?: StyleProp<ViewStyle>;

  /** Стиль для фона трека (неактивной части). */
  trackStyle?: StyleProp<ViewStyle>;

  /** Стиль для ползунка. */
  thumbStyle?: StyleProp<ViewStyle>;

  /** Стили внешнего контейнера слайдера. */
  style?: StyleProp<ViewStyle>;

  /** Стили текста текущего значения под слайдером. */
  valueTextStyle?: StyleProp<TextStyle>;

  /** Описание для скринридеров (TalkBack / VoiceOver). */
  accessibilityLabel?: string;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Округляет значение с учётом количества знаков после запятой в `step`,
 * чтобы избежать артефактов плавающей точки вроде `0.30000000000000004`.
 */
function roundToStepPrecision(val: number, step: number): number {
  const stepStr = step.toString();
  const decimalIdx = stepStr.indexOf(".");
  if (decimalIdx === -1) return Math.round(val);
  const precision = stepStr.length - decimalIdx - 1;
  return Number(val.toFixed(Math.min(precision, 6)));
}

/**
 * Многослойный настраиваемый слайдер с поддержкой шага (`step`), шкалы (`showScale`),
 * кастомных изображений трека/ползунка (`trackImage`, `thumbImage`), вуали (`overlayColor`),
 * блокировки (`disabled`) и автоматической адаптацией к теме.
 */
function Slider({
  min = 0,
  max = 100,
  step = 1,
  value = 0,
  disabled = false,
  formatValue,
  formatScale,
  onChange,
  onChangeEnd,
  onStart,
  onFinish,
  activeColor,
  inactiveColor,
  overlayColor,
  thumbColor,
  thumbSize = 25,
  trackHeight = 10,
  fillHeight,
  trackImage,
  trackImageStyle,
  thumbImage,
  thumbImageStyle,
  showCurrentValue = false,
  showScale = false,
  tickCount = 5,
  valueTextStyle,
  style,
  fillStyle,
  trackStyle,
  thumbStyle,
  trackPaddingLeft = 0,
  trackPaddingRight = 0,
  accessibilityLabel,
  testID,
}: SliderProps) {
  const { theme } = useTheme();
  const [sliderWidth, setSliderWidth] = useState(0);
  const [internalValue, setInternalValue] = useState(value);

  // Ref для актуального значения, контейнера трека и коллбеков
  const trackRef = useRef<React.ComponentRef<typeof View>>(null);
  const currentValueRef = useRef(value);
  const trackX = useRef(0);
  const callbacksRef = useRef({ onChange, onChangeEnd, onStart, onFinish });
  callbacksRef.current = { onChange, onChangeEnd, onStart, onFinish };

  // Синхронизация внутреннего значения с пропсом value (работает даже при disabled=true)
  useEffect(() => {
    if (Number.isFinite(value)) {
      currentValueRef.current = value;
      setInternalValue(value);
    }
  }, [value]);

  // --- ЦВЕТА ---
  const finalActiveColor = activeColor || theme.colors.slider.activeColor;
  const finalInactiveColor = inactiveColor || theme.colors.slider.inactiveColor;
  const finalOverlayColor = overlayColor || "transparent";
  const sliderThumbColor =
    thumbColor || (thumbImage ? "transparent" : theme.colors.slider.thumbColor);

  // --- ГЕОМЕТРИЯ ---
  const activeH = fillHeight !== undefined ? fillHeight : trackHeight;

  const flatThumbStyle = (StyleSheet.flatten(thumbStyle) || {}) as ViewStyle;
  const tWidth =
    typeof flatThumbStyle.width === "number" ? flatThumbStyle.width : thumbSize;
  const tHeight =
    typeof flatThumbStyle.height === "number"
      ? flatThumbStyle.height
      : thumbSize;

  const flatFillStyle = (StyleSheet.flatten(fillStyle) || {}) as ViewStyle;
  const fHeight =
    typeof flatFillStyle.height === "number" ? flatFillStyle.height : activeH;

  const percent = useMemo(() => {
    const range = max - min;
    if (range <= 0) return 0;
    return Math.min(Math.max((internalValue - min) / range, 0), 1);
  }, [internalValue, min, max]);

  const effectiveWidth = Math.max(
    0,
    sliderWidth - trackPaddingLeft - trackPaddingRight
  );

  const thumbCenter =
    sliderWidth > 0 && Number.isFinite(percent)
      ? trackPaddingLeft + percent * effectiveWidth
      : trackPaddingLeft;
  const thumbLeft = thumbCenter - tWidth / 2;

  const handleLayout = (e: LayoutChangeEvent) => {
    setSliderWidth(e.nativeEvent.layout.width);
    trackRef.current?.measureInWindow((x) => {
      if (Number.isFinite(x)) {
        trackX.current = x;
      }
    });
  };

  // Вычисление и обновление значения по координате X относительно левого края трека
  const updateValueFromPosition = useCallback(
    (pos: number) => {
      const clampedPos = Math.max(
        0,
        Math.min(pos - trackPaddingLeft, effectiveWidth)
      );
      const range = max - min;
      const ratio = effectiveWidth > 0 ? clampedPos / effectiveWidth : 0;

      let newValue: number;
      if (step > 0) {
        const raw = (ratio * range) / step;
        newValue = roundToStepPrecision(Math.round(raw) * step + min, step);
      } else {
        newValue = min + ratio * range;
      }

      const clampedValue = Math.max(min, Math.min(newValue, max));
      currentValueRef.current = clampedValue;
      setInternalValue(clampedValue);
      callbacksRef.current.onChange?.(clampedValue);
      return clampedValue;
    },
    [effectiveWidth, max, min, step, trackPaddingLeft]
  );

  // Единый PanResponder на весь трек: обрабатывает и клик, и перетаскивание,
  // измеряет актуальную позицию trackRef при старте (корректно работает внутри TabView/ScrollView)
  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderTerminationRequest: () => false,
        onShouldBlockNativeResponder: () => true,

        onPanResponderGrant: (e) => {
          if (disabled) return;
          const touchPageX = e.nativeEvent.pageX;
          const touchLocationX = e.nativeEvent.locationX;

          if (trackRef.current?.measureInWindow) {
            trackRef.current.measureInWindow((x) => {
              if (Number.isFinite(x)) {
                trackX.current = x;
                const startValue = updateValueFromPosition(touchPageX - x);
                callbacksRef.current.onStart?.(startValue);
              } else {
                const startValue = updateValueFromPosition(touchLocationX);
                callbacksRef.current.onStart?.(startValue);
              }
            });
          } else {
            const startValue = updateValueFromPosition(touchLocationX);
            callbacksRef.current.onStart?.(startValue);
          }
        },
        onPanResponderMove: (e) => {
          if (disabled) return;
          const centerX = e.nativeEvent.pageX - trackX.current;
          updateValueFromPosition(centerX);
        },
        onPanResponderRelease: () => {
          if (disabled) return;
          const finalVal = currentValueRef.current;
          callbacksRef.current.onFinish?.(finalVal);
          callbacksRef.current.onChangeEnd?.(finalVal);
        },
        onPanResponderTerminate: () => {
          if (disabled) return;
          const finalVal = currentValueRef.current;
          callbacksRef.current.onFinish?.(finalVal);
          callbacksRef.current.onChangeEnd?.(finalVal);
        },
      }),
    [disabled, updateValueFromPosition]
  );

  // Деления шкалы (тики)
  const ticks = useMemo(() => {
    const arr: number[] = [];
    const range = max - min;
    if (showScale && range > 0) {
      if (tickCount > 1) {
        for (let i = 0; i < tickCount; i++) {
          arr.push(min + (i * range) / (tickCount - 1));
        }
      } else {
        arr.push(min);
      }
    }
    return arr;
  }, [min, max, tickCount, showScale]);

  const trackRadius = trackImage ? 0 : trackHeight / 2;

  return (
    <View
      testID={testID}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{ min, max, now: internalValue }}
      accessibilityState={{ disabled }}
      style={[styles.container, disabled && styles.disabled, style]}
    >
      <View
        ref={trackRef}
        collapsable={false}
        style={[
          styles.trackContainer,
          { height: Math.max(30, trackHeight) },
        ]}
        onLayout={handleLayout}
        {...panResponder.panHandlers}
      >
        {/* --- СЛОЙ 1: ФОН (Нижний) --- */}
        <View
          pointerEvents="none"
          style={[
            styles.trackLayer,
            {
              left: trackPaddingLeft,
              width: effectiveWidth,
              height: trackHeight,
              borderRadius: trackRadius,
              marginTop: -trackHeight / 2,
              backgroundColor: finalInactiveColor,
            },
            trackStyle,
          ]}
        />

        {/* --- СЛОЙ 2: АКТИВНЫЙ ЦВЕТ (Средний) --- */}
        <View
          pointerEvents="none"
          style={[
            styles.trackLayer,
            {
              left: trackPaddingLeft,
              width: Math.max(0, thumbCenter - trackPaddingLeft),
              backgroundColor: finalActiveColor,
              height: fHeight,
              borderRadius: fHeight / 2,
              marginTop: -fHeight / 2,
            },
            fillStyle,
          ]}
        />

        {/* --- СЛОЙ 3: КАРТИНКА (Верхний, текстура/рамка) --- */}
        {trackImage ? (
          <Image
            pointerEvents="none"
            source={trackImage}
            style={[
              styles.trackLayer,
              {
                width: sliderWidth,
                height: trackHeight,
                marginTop: -trackHeight / 2,
              },
              trackImageStyle,
            ]}
            resizeMode="stretch"
          />
        ) : null}

        {/* --- СЛОЙ 4: ВУАЛЬ (Поверх картинки справа от ползунка) --- */}
        {finalOverlayColor !== "transparent" ? (
          <View
            pointerEvents="none"
            style={[
              styles.overlayLayer,
              {
                left: thumbCenter,
                right: trackPaddingRight,
                height: trackHeight,
                borderTopRightRadius: trackRadius,
                borderBottomRightRadius: trackRadius,
                marginTop: -trackHeight / 2,
                backgroundColor: finalOverlayColor,
              },
            ]}
          />
        ) : null}

        {/* --- ШКАЛА --- */}
        {showScale && sliderWidth > 0 ? (
          <View pointerEvents="none" style={styles.scaleAbsoluteContainer}>
            {ticks.map((tick, i) => {
              const pos =
                trackPaddingLeft +
                ((tick - min) / (max - min)) * effectiveWidth;
              return (
                <View
                  key={i}
                  style={[
                    styles.scaleItemAbsolute,
                    { width: 50, left: pos - 25 },
                  ]}
                >
                  <View
                    style={[
                      styles.tickCentered,
                      { backgroundColor: theme.colors.text },
                    ]}
                  />
                  <Text
                    style={[styles.scaleText, { color: theme.colors.text }]}
                  >
                    {formatScale ? formatScale(tick) : tick.toFixed(1)}
                  </Text>
                </View>
              );
            })}
          </View>
        ) : null}

        {/* --- ПОЛЗУНОК --- */}
        <View
          pointerEvents="none"
          style={[
            styles.thumb,
            !thumbImage && styles.thumbShadow,
            {
              left: thumbLeft,
              width: tWidth,
              height: tHeight,
              borderRadius: tWidth / 2,
              backgroundColor: sliderThumbColor,
              marginTop: -tHeight / 2,
            },
            thumbStyle,
          ]}
        >
          {thumbImage ? (
            <Image
              source={thumbImage}
              style={[styles.thumbImage, thumbImageStyle]}
              resizeMode="contain"
            />
          ) : null}
        </View>
      </View>

      {/* --- ТЕКУЩЕЕ ЗНАЧЕНИЕ --- */}
      {showCurrentValue ? (
        <View
          style={showScale ? styles.valueContainerWithScale : styles.valueContainer}
        >
          <Text
            style={[styles.value, { color: theme.colors.text }, valueTextStyle]}
          >
            {formatValue
              ? `${formatValue(internalValue)}`
              : internalValue.toFixed(1)}
          </Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.5,
  },
  trackContainer: {
    width: "100%",
    justifyContent: "center",
  },
  trackLayer: {
    position: "absolute",
    left: 0,
    top: "50%",
  },
  overlayLayer: {
    position: "absolute",
    right: 0,
    borderTopLeftRadius: 0,
    borderBottomLeftRadius: 0,
    top: "50%",
  },
  thumb: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
    top: "50%",
  },
  thumbShadow: {
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  thumbImage: {
    width: "100%",
    height: "100%",
  },
  valueContainer: {
    marginTop: -5,
  },
  valueContainerWithScale: {
    marginTop: 15,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
  },
  scaleText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  scaleAbsoluteContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 40,
  },
  scaleItemAbsolute: {
    position: "absolute",
    alignItems: "center",
  },
  tickCentered: {
    width: 2,
    height: 18,
    marginBottom: 10,
    marginTop: 2,
  },
});

export default memo(Slider);
