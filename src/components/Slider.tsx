import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  LayoutChangeEvent,
  StyleProp,
  ViewStyle,
  TextStyle,
  Pressable,
  Image,
  ImageSourcePropType,
  ImageStyle,
} from "react-native";
import { useTheme } from "../theme/chlibTheme";

interface SliderProps {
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
   * @default 1
   */
  step?: number;

  /**
   * Текущее значение слайдера (управляемое извне).
   */
  value?: number;

  /**
   * Блокирует взаимодействие пользователя со слайдером.
   * Если true:
   * 1. Слайдер НЕ реагирует на нажатия и свайпы.
   * 2. Слайдер ПРОДОЛЖАЕТ обновляться при изменении пропа `value` (например, от плеера).
   * 3. Компонент становится полупрозрачным (visual feedback).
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
   * Вызывается при каждом изменении значения (во время перетаскивания).
   * Используйте для обновления UI в реальном времени.
   */
  onChange?: (val: number) => void;

  /**
   * Вызывается только когда пользователь отпустил ползунок или закончил клик.
   * Используйте для "тяжелых" действий (например, seekTo в плеере).
   */
  onChangeEnd?: (val: number) => void;

  /** Вызывается при начале перетаскивания. */
  onStart?: (val: number) => void;

  /** Вызывается при завершении перетаскивания (аналог onChangeEnd). */
  onFinish?: (val: number) => void;

  /** Отступ слева для трека (полезно если trackImage имеет рамку) */
  trackPaddingLeft?: number;

  /** Отступ справа для трека (полезно если trackImage имеет рамку) */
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
   * Используйте полупрозрачный цвет (например, "rgba(0,0,0,0.5)"),
   * чтобы затемнить "непройденную" часть картинки.
   * @default "transparent"
   */
  overlayColor?: string;

  /**
   * Цвет самого ползунка (кружка).
   * Если задан `thumbImage`, этот цвет игнорируется или становится прозрачным.
   */
  thumbColor?: string;

  // --- РАЗМЕРЫ ---

  /** Размер ползунка (диаметр кружка или размер картинки). */
  thumbSize?: number;

  /**
   * Общая высота трека (контейнера/фона/рамки).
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
   * Должно быть PNG с прозрачностью, если вы хотите видеть activeColor под ним.
   */
  trackImage?: ImageSourcePropType;
  trackImageStyle?: StyleProp<ImageStyle>;

  /**
   * Изображение для ползунка (вместо стандартного кружка).
   */
  thumbImage?: ImageSourcePropType;
  thumbImageStyle?: StyleProp<ImageStyle>;

  // --- НАСТРОЙКИ ОТОБРАЖЕНИЯ ---

  /** Показывать ли текущее значение текстом под слайдером. */
  showCurrentValue?: boolean;
  /** Показывать ли шкалу с делениями над слайдером. */
  showScale?: boolean;
  /** Количество делений на шкале. */
  tickCount?: number;

  /** Стиль для активной части трека (заливки) */
  fillStyle?: StyleProp<ViewStyle>;

  /** Стиль для фона трека (неактивной части) */
  trackStyle?: StyleProp<ViewStyle>;

  /** Стиль для ползунка */
  thumbStyle?: StyleProp<ViewStyle>;

  style?: StyleProp<ViewStyle>;
  valueTextStyle?: StyleProp<TextStyle>;
}

export default function Slider({
  min = 0,
  max = 100,
  step = 1,
  value = 0,
  disabled = false, // <--- Новый проп блокировки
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
}: SliderProps) {
  const { theme } = useTheme();
  const [sliderWidth, setSliderWidth] = useState(0);
  const [internalValue, setInternalValue] = useState(value);
  const trackX = useRef(0);

  // Синхронизация внутреннего значения с пропсом value (например, от плеера)
  // Работает ДАЖЕ если disabled=true
  useEffect(() => {
    if (Number.isFinite(value)) {
      setInternalValue(value);
    }
  }, [value]);

  // --- COLORS ---
  const finalActiveColor = activeColor || theme.colors.slider.activeColor;
  const finalInactiveColor = inactiveColor || theme.colors.slider.inactiveColor;
  // Overlay прозрачный по умолчанию, чтобы не скрывать картинку, если не просят
  const finalOverlayColor = overlayColor || "transparent";
  const sliderThumbColor =
    thumbColor || (thumbImage ? "transparent" : theme.colors.slider.thumbColor);

  // --- GEOMETRY ---
  // Высота активной полосы (или равна треку, или кастомная)
  const activeH = fillHeight !== undefined ? fillHeight : trackHeight;

  const flatThumbStyle = StyleSheet.flatten(thumbStyle || {}) as ViewStyle;
  const tWidth = (flatThumbStyle.width as number) ?? thumbSize;
  const tHeight = (flatThumbStyle.height as number) ?? thumbSize;

  const flatFillStyle = StyleSheet.flatten(fillStyle || {}) as ViewStyle;
  const fHeight = (flatFillStyle.height as number) ?? activeH;

  const percent = useMemo(() => {
    const range = max - min;
    if (range <= 0) return 0;
    return Math.min(Math.max((internalValue - min) / range, 0), 1);
  }, [internalValue, min, max]);

  const effectiveWidth = Math.max(0, sliderWidth - trackPaddingLeft - trackPaddingRight);

  const thumbCenter =
    sliderWidth > 0 && Number.isFinite(percent)
      ? trackPaddingLeft + percent * effectiveWidth
      : trackPaddingLeft;
  const thumbLeft = thumbCenter - tWidth / 2;

  const handleLayout = (e: LayoutChangeEvent) => {
    setSliderWidth(e.nativeEvent.layout.width);
    (e.target as any).measure?.((_x: number, _y: number, _w: number, _h: number, pageX: number) => {
      trackX.current = pageX;
    });
  };

  const updateValueFromPosition = (pos: number) => {
    const clampedPos = Math.max(0, Math.min(pos - trackPaddingLeft, effectiveWidth));
    const range = max - min;
    const raw = effectiveWidth > 0 ? ((clampedPos / effectiveWidth) * range) / step : 0;
    const newValue = Math.round(raw) * step + min;
    const clampedValue = Math.max(min, Math.min(newValue, max));
    setInternalValue(clampedValue);
    onChange?.(clampedValue);
    return clampedValue;
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        // Разрешаем захват жеста, ТОЛЬКО если слайдер НЕ заблокирован
        onStartShouldSetPanResponder: () => !disabled,

        onPanResponderGrant: (e) => {
          if (disabled) return;
          const centerX = e.nativeEvent.pageX - trackX.current;
          const startValue = updateValueFromPosition(centerX);
          onStart?.(startValue);
        },
        onPanResponderMove: (e) => {
          if (disabled) return;
          const centerX = e.nativeEvent.pageX - trackX.current;
          updateValueFromPosition(centerX);
        },
        onPanResponderRelease: () => {
          if (disabled) return;
          onFinish?.(internalValue);
          onChangeEnd?.(internalValue);
        },
      }),
    [internalValue, sliderWidth, min, max, step, disabled, trackPaddingLeft, effectiveWidth], // Добавляем disabled в зависимости
  );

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

  const styles = StyleSheet.create({
    container: {
      flexDirection: "column",
      alignItems: "center",
      // Визуальная индикация блокировки
      opacity: disabled ? 0.5 : 1,
    },
    trackContainer: {
      width: "100%",
      // Увеличиваем высоту контейнера для удобства нажатия, если сам трек тонкий
      height: Math.max(30, trackHeight),
      justifyContent: "center",
    },
    // Базовый стиль для всех слоев.
    // Используем технику абсолютного центрирования по вертикали.
    trackLayer: {
      position: "absolute",
      left: 0,
      height: trackHeight,
      // borderRadius: trackHeight / 2,
      top: "50%",
      marginTop: -trackHeight / 2,
    },
    overlayLayer: {
      position: "absolute",
      right: 0,
      height: trackHeight,
      borderTopRightRadius: trackHeight / 2,
      borderBottomRightRadius: trackHeight / 2,
      borderTopLeftRadius: 0,
      borderBottomLeftRadius: 0,
      top: "50%",
      marginTop: -trackHeight / 2,
    },
    thumb: {
      position: "absolute",
      justifyContent: "center",
      alignItems: "center",
      elevation: thumbImage ? 0 : 6,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: thumbImage ? 0 : 0.25,
      shadowRadius: thumbImage ? 0 : 3.84,
      top: "50%",
    },
    thumbImage: {
      width: "100%",
      height: "100%",
    },
    valueContainer: {
      marginTop: showScale ? 15 : -5,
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

  return (
    <View style={[styles.container, style]}>
      <Pressable
        style={styles.trackContainer}
        onLayout={handleLayout}
        disabled={disabled} // <--- Отключаем клики по треку
        onPress={(e: any) => {
          if (disabled) return;
          const pos = e.nativeEvent.locationX;
          const newValue = updateValueFromPosition(pos);
          onStart?.(newValue);
          onFinish?.(newValue);
          onChangeEnd?.(newValue);
        }}
      >
        {/* --- СЛОЙ 1: ФОН (Нижний) --- */}
        <View
          style={[
            styles.trackLayer,
            { left: trackPaddingLeft, width: effectiveWidth, backgroundColor: finalInactiveColor },
            trackStyle,
          ]}
        />

        {/* --- СЛОЙ 2: АКТИВНЫЙ ЦВЕТ (Средний) --- */}
        {/* Поддерживает fillHeight для тонкой линии внутри толстого трека */}
        <View
          style={[
            styles.trackLayer,
            {
              left: trackPaddingLeft,
              width: Math.max(0, thumbCenter - trackPaddingLeft),
              backgroundColor: finalActiveColor,
              // Переопределяем высоту и центрирование для заливки
              height: fHeight,
              borderRadius: fHeight / 2,
              marginTop: -fHeight / 2,
            },
            fillStyle,
          ]}
        />

        {/* --- СЛОЙ 3: КАРТИНКА (Верхний, текстура/рамка) --- */}
        {trackImage && (
          <Image
            source={trackImage}
            style={[styles.trackLayer, { width: sliderWidth }, trackImageStyle]}
            resizeMode="stretch"
          />
        )}

        {/* --- СЛОЙ 4: ВУАЛЬ (Поверх картинки) --- */}
        {/* Рисуется только если задан overlayColor (по умолчанию прозрачный) */}
        <View
          style={[
            styles.overlayLayer,
            {
              left: thumbCenter,
              right: trackPaddingRight,
              backgroundColor: finalOverlayColor,
            },
          ]}
        />

        {/* --- ШКАЛА --- */}
        {showScale && sliderWidth > 0 && (
          <View style={styles.scaleAbsoluteContainer}>
            {ticks.map((tick, i) => {
              const pos = trackPaddingLeft + ((tick - min) / (max - min)) * effectiveWidth;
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
        )}

        {/* --- ПОЛЗУНОК --- */}
        <View
          style={[
            styles.thumb,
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
          {...panResponder.panHandlers}
        >
          {thumbImage && (
            <Image
              source={thumbImage}
              style={[styles.thumbImage, thumbImageStyle]}
              resizeMode="contain"
            />
          )}
        </View>
      </Pressable>

      {/* --- ТЕКУЩЕЕ ЗНАЧЕНИЕ --- */}
      {showCurrentValue && (
        <View style={styles.valueContainer}>
          <Text
            style={[styles.value, { color: theme.colors.text }, valueTextStyle]}
          >
            {formatValue
              ? `${formatValue(internalValue)}`
              : internalValue.toFixed(1)}
          </Text>
        </View>
      )}
    </View>
  );
}

/* ===========================================================================
   ПРИМЕРЫ ИСПОЛЬЗОВАНИЯ
===========================================================================

1. ОБЫЧНЫЙ АУДИО СЛАЙДЕР С БЛОКИРОВКОЙ
   <Slider 
      value={position}
      max={duration}
      disabled={isLocked} // Если true, слайдер двигается сам, но не реагирует на пальцы
      onFinish={(val) => TrackPlayer.seekTo(val)}
   />

2. СЛАЙДЕР С КАРТИНКОЙ И ВУАЛЬЮ (Аудио волна)
   <Slider 
      trackImage={require('./assets/sound-wave.png')} 
      trackHeight={30}
      overlayColor="rgba(0,0,0, 0.6)" // Затемняем "будущее"
      thumbImage={require('./assets/knob.png')}
   />

3. "ТЕРМОМЕТР" (Тонкая линия внутри стеклянной трубки)
   <Slider 
      trackImage={require('./assets/glass-tube.png')} 
      trackHeight={24}
      fillHeight={8}              // Жидкость тоньше трубки
      activeColor="red"           // Цвет жидкости
      inactiveColor="#eee"        // Цвет фона внутри трубки
      thumbColor="red"
   />

4. ГРАДИЕНТНЫЙ ПОЛЗУНОК (Без оверлея)
   <Slider 
      trackImage={require('./assets/rainbow-gradient.png')} 
      trackHeight={12}
      activeColor="transparent"   // Убираем цвет, чтобы видеть градиент
      overlayColor="rgba(255,255,255, 0.8)" // Белая шторка скрывает градиент справа
   />
*/
