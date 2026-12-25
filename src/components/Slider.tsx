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
import LinearGradient from "./LinearGradient";

/**
 * Значение размера или отступа в пикселях либо в процентах от базового размера (например, `45` или `'13%'`).
 */
export type SliderSizeValue = number | `${number}%`;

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

  /**
   * Отступ слева для трека в пикселях или процентах от ширины слайдера
   * (например, `45` или `'13%'` — удобно для `trackImage` с рамкой на любых экранах).
   * @default 0
   */
  trackPaddingLeft?: SliderSizeValue;

  /**
   * Отступ справа для трека в пикселях или процентах от ширины слайдера
   * (например, `45` или `'13%'` — удобно для `trackImage` с рамкой на любых экранах).
   * @default 0
   */
  trackPaddingRight?: SliderSizeValue;

  // --- ЦВЕТА ---

  /**
   * Цвет активной части трека (СЛЕВА от ползунка).
   * Отрисовывается на Слое 2 (под картинкой, но поверх фона).
   */
  activeColor?: string;

  /**
   * Опциональная градиентная заливка активной части трека (массив из 2+ цветов, например `['#38BDF8', '#E07A5F']`).
   * Градиент закреплён по ширине трека и плавно раскрывается по мере движения ползунка.
   */
  fillGradient?: string[];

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

  /**
   * Цвет центральной точки внутри ползунка (если не используется `thumbImage`).
   */
  thumbDotColor?: string;

  // --- РАЗМЕРЫ ---

  /** Размер ползунка (диаметр кружка или размер картинки) в пикселях. @default 25 */
  thumbSize?: number;

  /**
   * Общая высота трека (контейнера/фона/рамки) в пикселях.
   * @default 10
   */
  trackHeight?: number;

  /**
   * Высота активной линии заливки (слева) в пикселях или процентах от `trackHeight` (например, `8` или `'50%'`).
   * - Если не задано: равна `trackHeight`.
   * - Если меньше `trackHeight`: полоса будет тоньше и автоматически отцентрована по вертикали.
   * Полезно для эффекта "жидкости внутри трубки" или тонкого прогресса внутри толстой рамки.
   */
  fillHeight?: SliderSizeValue;

  /**
   * Радиус скругления углов трека и заливки в пикселях.
   * По умолчанию `0` при наличии `trackImage`, иначе `trackHeight / 2`.
   */
  borderRadius?: number;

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
   * Изображение текстуры активной заливки (внутри активной части трека).
   * Растягивается на всю рабочую ширину трека и плавно открывается при движении ползунка.
   */
  fillImage?: ImageSourcePropType;
  /** Стили изображения текстуры заливки. */
  fillImageStyle?: StyleProp<ImageStyle>;

  /**
   * Изображение для ползунка (вместо стандартного кружка).
   */
  thumbImage?: ImageSourcePropType;
  /** Стили изображения ползунка. */
  thumbImageStyle?: StyleProp<ImageStyle>;

  // --- НАСТРОЙКИ ОТОБРАЖЕНИЯ ---

  /** Показывать ли текущее значение текстом под слайдером. @default false */
  showCurrentValue?: boolean;

  /**
   * Показывать всплывающий пузырь (tooltip) с текущим значением прямо над ползунком:
   * - `'never'` / `false` — не показывать (по умолчанию)
   * - `'dragging'` — показывать только во время перетаскивания
   * - `'always'` / `true` — показывать всегда
   * @default 'never'
   */
  showValueTooltip?: "never" | "dragging" | "always" | boolean;

  /** Цвет фона всплывающего пузыря значения (`showValueTooltip`). */
  tooltipBackgroundColor?: string;

  /** Цвет текста всплывающего пузыря значения (`showValueTooltip`). */
  tooltipTextColor?: string;

  /** Дополнительные стили всплывающего пузыря значения. */
  tooltipStyle?: StyleProp<ViewStyle>;

  /** Показывать ли шкалу с делениями под слайдером. @default false */
  showScale?: boolean;

  /** Количество основных (крупных) делений с подписями на шкале. @default 5 */
  tickCount?: number;

  /** Количество мелких промежуточных делений между соседними крупными делениями (`0` — скрыть). @default 4 */
  minorTicks?: number;

  /** Подсвечивать пройденные деления шкалы цветом `activeColor`. @default false */
  highlightPassedTicks?: boolean;

  /** Цвет основных (крупных) рисок шкалы. */
  scaleTickColor?: string;

  /** Цвет мелких промежуточных рисок шкалы. */
  scaleMinorTickColor?: string;

  /** Стили подписей чисел на шкале. */
  scaleTextStyle?: StyleProp<TextStyle>;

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
 * Преобразует число или процентную строку (`'13%'`) в пиксели относительно `referenceSize`.
 */
function resolveSizeValue(
  value: SliderSizeValue | undefined,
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

/**
 * Аккуратно форматирует число: целые без `.0`, дробные без лишних хвостовых нулей.
 */
function formatNumberClean(val: number): string {
  if (Math.abs(val - Math.round(val)) < 1e-6) {
    return String(Math.round(val));
  }
  return String(Number(val.toFixed(2)));
}

/**
 * Многослойный настраиваемый слайдер с поддержкой шага (`step`), шкалы (`showScale`),
 * всплывающего пузыря значения (`showValueTooltip`), градиентной заливки (`fillGradient`),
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
  fillGradient,
  inactiveColor,
  overlayColor,
  thumbColor,
  thumbDotColor,
  thumbSize = 25,
  trackHeight = 10,
  fillHeight,
  borderRadius,
  trackImage,
  trackImageStyle,
  fillImage,
  fillImageStyle,
  thumbImage,
  thumbImageStyle,
  showCurrentValue = false,
  showValueTooltip = "never",
  tooltipBackgroundColor,
  tooltipTextColor,
  tooltipStyle,
  showScale = false,
  tickCount = 5,
  minorTicks = 4,
  highlightPassedTicks = false,
  scaleTickColor,
  scaleMinorTickColor,
  scaleTextStyle,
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
  const isDark = theme.mode === "dark";
  const [sliderWidth, setSliderWidth] = useState(0);
  const [internalValue, setInternalValue] = useState(value);
  const [isDragging, setIsDragging] = useState(false);
  const [tooltipWidth, setTooltipWidth] = useState(48);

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
  const activeH = resolveSizeValue(fillHeight, trackHeight, trackHeight);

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

  const resolvedPaddingLeft = resolveSizeValue(
    trackPaddingLeft,
    sliderWidth,
    0
  );
  const resolvedPaddingRight = resolveSizeValue(
    trackPaddingRight,
    sliderWidth,
    0
  );

  const percent = useMemo(() => {
    const range = max - min;
    if (range <= 0) return 0;
    return Math.min(Math.max((internalValue - min) / range, 0), 1);
  }, [internalValue, min, max]);

  const effectiveWidth = Math.max(
    0,
    sliderWidth - resolvedPaddingLeft - resolvedPaddingRight
  );

  const thumbCenter =
    sliderWidth > 0 && Number.isFinite(percent)
      ? resolvedPaddingLeft + percent * effectiveWidth
      : resolvedPaddingLeft;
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
        Math.min(pos - resolvedPaddingLeft, effectiveWidth)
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
    [effectiveWidth, max, min, step, resolvedPaddingLeft]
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
          setIsDragging(true);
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
          setIsDragging(false);
          const finalVal = currentValueRef.current;
          callbacksRef.current.onFinish?.(finalVal);
          callbacksRef.current.onChangeEnd?.(finalVal);
        },
        onPanResponderTerminate: () => {
          if (disabled) return;
          setIsDragging(false);
          const finalVal = currentValueRef.current;
          callbacksRef.current.onFinish?.(finalVal);
          callbacksRef.current.onChangeEnd?.(finalVal);
        },
      }),
    [disabled, updateValueFromPosition]
  );

  // Основные и промежуточные деления шкалы
  const { majorTicks, minorTickPositions } = useMemo(() => {
    const majors: number[] = [];
    const minors: number[] = [];
    const range = max - min;
    if (showScale && range > 0) {
      if (tickCount > 1) {
        const majorStep = range / (tickCount - 1);
        for (let i = 0; i < tickCount; i++) {
          const val = min + i * majorStep;
          majors.push(val);
          if (i < tickCount - 1 && minorTicks > 0) {
            const subStep = majorStep / (minorTicks + 1);
            for (let m = 1; m <= minorTicks; m++) {
              minors.push(val + m * subStep);
            }
          }
        }
      } else {
        majors.push(min);
      }
    }
    return { majorTicks: majors, minorTickPositions: minors };
  }, [min, max, tickCount, minorTicks, showScale]);

  const inactiveHeight = trackImage ? fHeight : trackHeight;
  const trackRadius = borderRadius ?? (trackImage ? 0 : inactiveHeight / 2);
  const fillRadius = Math.min(trackRadius, fHeight / 2);
  const activeFillWidth = Math.max(0, thumbCenter - resolvedPaddingLeft);
  const useGradient = Boolean(fillGradient && fillGradient.length >= 2);

  const isTooltipVisible =
    showValueTooltip === true ||
    showValueTooltip === "always" ||
    (showValueTooltip === "dragging" && isDragging);

  const reserveTooltipSpace =
    showValueTooltip === true ||
    showValueTooltip === "always" ||
    showValueTooltip === "dragging";

  const resolvedTooltipBg =
    tooltipBackgroundColor ?? (isDark ? "#1E2433" : "#1F2937");
  const resolvedTooltipText = tooltipTextColor ?? "#FFFFFF";
  const resolvedMajorTickColor =
    scaleTickColor ?? (isDark ? "#94A3B8" : "#64748B");
  const resolvedMinorTickColor =
    scaleMinorTickColor ?? (isDark ? "#475569" : "#CBD5E1");

  const tooltipLeft = Math.max(
    0,
    Math.min(
      thumbCenter - tooltipWidth / 2,
      Math.max(0, sliderWidth - tooltipWidth)
    )
  );
  const formattedTooltip = formatValue
    ? formatValue(internalValue)
    : formatNumberClean(internalValue);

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
      {/* --- ВСПЛЫВАЮЩИЙ ПУЗЫРЬ ЗНАЧЕНИЯ (TOOLTIP) --- */}
      {reserveTooltipSpace ? (
        <View style={styles.tooltipTrack} pointerEvents="none">
          {isTooltipVisible && sliderWidth > 0 ? (
            <View
              onLayout={(e) => {
                const w = e.nativeEvent.layout.width;
                if (w > 0 && Math.abs(w - tooltipWidth) > 1) {
                  setTooltipWidth(w);
                }
              }}
              style={[styles.tooltipAnchor, { left: tooltipLeft }]}
            >
              <View
                style={[
                  styles.tooltipBubble,
                  {
                    backgroundColor: resolvedTooltipBg,
                    borderColor: isDark ? "#334155" : "transparent",
                  },
                  tooltipStyle,
                ]}
              >
                <Text
                  numberOfLines={1}
                  style={[styles.tooltipText, { color: resolvedTooltipText }]}
                >
                  {formattedTooltip}
                </Text>
              </View>
              <View
                style={[
                  styles.tooltipArrow,
                  { borderTopColor: resolvedTooltipBg },
                ]}
              />
            </View>
          ) : null}
        </View>
      ) : null}

      <View
        ref={trackRef}
        collapsable={false}
        style={[
          styles.trackContainer,
          { height: Math.max(30, trackHeight, tHeight) },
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
              left: resolvedPaddingLeft,
              width: effectiveWidth,
              height: inactiveHeight,
              borderRadius: trackRadius,
              marginTop: -inactiveHeight / 2,
              backgroundColor: finalInactiveColor,
            },
            trackStyle,
          ]}
        />

        {/* --- СЛОЙ 2: АКТИВНЫЙ ЦВЕТ, ГРАДИЕНТ ИЛИ ТЕКСТУРА (Средний) --- */}
        <View
          pointerEvents="none"
          style={[
            styles.trackLayer,
            {
              left: resolvedPaddingLeft,
              width: activeFillWidth,
              backgroundColor: useGradient ? "transparent" : finalActiveColor,
              height: fHeight,
              borderRadius: fillRadius,
              marginTop: -fHeight / 2,
              overflow: "hidden",
            },
            fillStyle,
          ]}
        >
          {useGradient && sliderWidth > 0 ? (
            <LinearGradient
              colors={fillGradient!}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={{ width: effectiveWidth, height: fHeight }}
            />
          ) : null}
          {fillImage && sliderWidth > 0 ? (
            <Image
              source={fillImage}
              style={[
                styles.fillImage,
                { width: effectiveWidth, height: fHeight },
                fillImageStyle,
              ]}
              resizeMode="stretch"
            />
          ) : null}
        </View>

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
                right: resolvedPaddingRight,
                height: trackHeight,
                borderTopRightRadius: trackRadius,
                borderBottomRightRadius: trackRadius,
                marginTop: -trackHeight / 2,
                backgroundColor: finalOverlayColor,
              },
            ]}
          />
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
          ) : thumbDotColor ? (
            <View
              style={{
                width: Math.max(6, Math.round(tWidth * 0.36)),
                height: Math.max(6, Math.round(tHeight * 0.36)),
                borderRadius: Math.round(tWidth * 0.18),
                backgroundColor: thumbDotColor,
              }}
            />
          ) : null}
        </View>
      </View>

      {/* --- ШКАЛА ПОД ТРЕКОМ (КРУПНЫЕ + МЕЛКИЕ ДЕЛЕНИЯ И ПОДПИСИ) --- */}
      {showScale && sliderWidth > 0 ? (
        <View pointerEvents="none" style={styles.scaleContainer}>
          {/* Полоса рисок */}
          <View style={styles.ticksRow}>
            {minorTickPositions.map((tickVal, idx) => {
              const ratio = (tickVal - min) / (max - min);
              const pos = resolvedPaddingLeft + ratio * effectiveWidth;
              const passed = highlightPassedTicks && tickVal <= internalValue;
              return (
                <View
                  key={`minor-${idx}`}
                  style={[
                    styles.minorTick,
                    {
                      left: pos - 0.75,
                      backgroundColor: passed
                        ? finalActiveColor
                        : resolvedMinorTickColor,
                    },
                  ]}
                />
              );
            })}

            {majorTicks.map((tickVal, idx) => {
              const ratio = (tickVal - min) / (max - min);
              const pos = resolvedPaddingLeft + ratio * effectiveWidth;
              const passed = highlightPassedTicks && tickVal <= internalValue;
              return (
                <View
                  key={`major-${idx}`}
                  style={[
                    styles.majorTick,
                    {
                      left: pos - 1.5,
                      backgroundColor: passed
                        ? finalActiveColor
                        : resolvedMajorTickColor,
                    },
                  ]}
                />
              );
            })}
          </View>

          {/* Полоса подписей (крайние не обрезаются) */}
          <View style={styles.labelsRow}>
            {majorTicks.map((tickVal, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === majorTicks.length - 1;
              const ratio = (tickVal - min) / (max - min);
              const pos = resolvedPaddingLeft + ratio * effectiveWidth;
              const label = formatScale
                ? formatScale(tickVal)
                : formatNumberClean(tickVal);

              return (
                <Text
                  key={`label-${idx}`}
                  numberOfLines={1}
                  style={[
                    styles.scaleText,
                    { color: theme.colors.secondaryText },
                    isFirst
                      ? { left: Math.max(0, pos - 2), textAlign: "left" }
                      : isLast
                        ? {
                            right: Math.max(0, sliderWidth - pos - 2),
                            textAlign: "right",
                          }
                        : {
                            left: pos - 28,
                            width: 56,
                            textAlign: "center",
                          },
                    scaleTextStyle,
                  ]}
                >
                  {label}
                </Text>
              );
            })}
          </View>
        </View>
      ) : null}

      {/* --- ТЕКУЩЕЕ ЗНАЧЕНИЕ --- */}
      {showCurrentValue ? (
        <View style={styles.valueContainer}>
          <Text
            style={[styles.value, { color: theme.colors.text }, valueTextStyle]}
          >
            {formatValue
              ? `${formatValue(internalValue)}`
              : formatNumberClean(internalValue)}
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
  fillImage: {
    position: "absolute",
    left: 0,
    top: 0,
  },
  valueContainer: {
    marginTop: 6,
  },
  value: {
    fontSize: 15,
    fontWeight: "600",
  },
  tooltipTrack: {
    width: "100%",
    height: 36,
    position: "relative",
    marginBottom: 2,
  },
  tooltipAnchor: {
    position: "absolute",
    bottom: 0,
    alignItems: "center",
  },
  tooltipBubble: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    minWidth: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  tooltipText: {
    fontSize: 13,
    fontWeight: "700",
  },
  tooltipArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderTopWidth: 5,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  scaleContainer: {
    width: "100%",
    marginTop: 4,
  },
  ticksRow: {
    width: "100%",
    height: 12,
    position: "relative",
  },
  majorTick: {
    position: "absolute",
    top: 0,
    width: 3,
    height: 10,
    borderRadius: 1.5,
  },
  minorTick: {
    position: "absolute",
    bottom: 0,
    width: 1.5,
    height: 5,
    borderRadius: 0.75,
  },
  labelsRow: {
    width: "100%",
    height: 18,
    marginTop: 3,
    position: "relative",
  },
  scaleText: {
    position: "absolute",
    top: 0,
    fontSize: 11,
    fontWeight: "600",
  },
});

export default memo(Slider);
