import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Pressable, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Slider({ min = 0, max = 100, step = 1, value = 0, disabled = false, // <--- Новый проп блокировки
formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, overlayColor, thumbColor, thumbSize = 25, trackHeight = 10, fillHeight, trackImage, trackImageStyle, thumbImage, thumbImageStyle, showCurrentValue = false, showScale = false, tickCount = 5, valueTextStyle, style, }) {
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
    const sliderThumbColor = thumbColor || (thumbImage ? "transparent" : theme.colors.slider.thumbColor);
    // --- GEOMETRY ---
    // Высота активной полосы (или равна треку, или кастомная)
    const activeH = fillHeight !== undefined ? fillHeight : trackHeight;
    const percent = useMemo(() => {
        const range = max - min;
        if (range <= 0)
            return 0;
        return Math.min(Math.max((internalValue - min) / range, 0), 1);
    }, [internalValue, min, max]);
    const thumbCenter = sliderWidth > 0 && Number.isFinite(percent) ? percent * sliderWidth : 0;
    const thumbLeft = thumbCenter - thumbSize / 2;
    const handleLayout = (e) => {
        setSliderWidth(e.nativeEvent.layout.width);
        e.target.measure?.((_x, _y, _w, _h, pageX) => {
            trackX.current = pageX;
        });
    };
    const updateValueFromPosition = (pos) => {
        const clampedPos = Math.max(0, Math.min(pos, sliderWidth));
        const range = max - min;
        const raw = ((clampedPos / sliderWidth) * range) / step;
        const newValue = Math.round(raw) * step + min;
        const clampedValue = Math.max(min, Math.min(newValue, max));
        setInternalValue(clampedValue);
        onChange?.(clampedValue);
        return clampedValue;
    };
    const panResponder = useMemo(() => PanResponder.create({
        // Разрешаем захват жеста, ТОЛЬКО если слайдер НЕ заблокирован
        onStartShouldSetPanResponder: () => !disabled,
        onPanResponderGrant: (e) => {
            if (disabled)
                return;
            const centerX = e.nativeEvent.pageX - trackX.current;
            const startValue = updateValueFromPosition(centerX);
            onStart?.(startValue);
        },
        onPanResponderMove: (e) => {
            if (disabled)
                return;
            const centerX = e.nativeEvent.pageX - trackX.current;
            updateValueFromPosition(centerX);
        },
        onPanResponderRelease: () => {
            if (disabled)
                return;
            onFinish?.(internalValue);
            onChangeEnd?.(internalValue);
        },
    }), [internalValue, sliderWidth, min, max, step, disabled]);
    const ticks = useMemo(() => {
        const arr = [];
        const range = max - min;
        if (showScale && range > 0) {
            if (tickCount > 1) {
                for (let i = 0; i < tickCount; i++) {
                    arr.push(min + (i * range) / (tickCount - 1));
                }
            }
            else {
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
            borderRadius: trackHeight / 2,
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
            marginTop: -thumbSize / 2,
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
            height: 15,
            marginBottom: 10,
            marginTop: 2,
        },
    });
    return (<View style={[styles.container, style]}>
      <Pressable style={styles.trackContainer} onLayout={handleLayout} disabled={disabled} // <--- Отключаем клики по треку
     onPress={(e) => {
            if (disabled)
                return;
            const pos = e.nativeEvent.locationX;
            const newValue = updateValueFromPosition(pos);
            onStart?.(newValue);
            onFinish?.(newValue);
            onChangeEnd?.(newValue);
        }}>
        {/* --- СЛОЙ 1: ФОН (Нижний) --- */}
        <View style={[styles.trackLayer, { width: sliderWidth, backgroundColor: finalInactiveColor }]}/>

        {/* --- СЛОЙ 2: АКТИВНЫЙ ЦВЕТ (Средний) --- */}
        {/* Поддерживает fillHeight для тонкой линии внутри толстого трека */}
        <View style={[
            styles.trackLayer,
            {
                width: thumbCenter,
                backgroundColor: finalActiveColor,
                // Переопределяем высоту и центрирование для заливки
                height: activeH,
                borderRadius: activeH / 2,
                marginTop: -activeH / 2,
            },
        ]}/>

        {/* --- СЛОЙ 3: КАРТИНКА (Верхний, текстура/рамка) --- */}
        {trackImage && (<Image source={trackImage} style={[styles.trackLayer, { width: sliderWidth }, trackImageStyle]} resizeMode="stretch"/>)}

        {/* --- СЛОЙ 4: ВУАЛЬ (Поверх картинки) --- */}
        {/* Рисуется только если задан overlayColor (по умолчанию прозрачный) */}
        <View style={[
            styles.overlayLayer,
            {
                left: thumbCenter,
                backgroundColor: finalOverlayColor,
            },
        ]}/>

        {/* --- ШКАЛА --- */}
        {showScale && sliderWidth > 0 && (<View style={styles.scaleAbsoluteContainer}>
            {ticks.map((tick, i) => {
                const pos = ((tick - min) / (max - min)) * sliderWidth;
                return (<View key={i} style={[styles.scaleItemAbsolute, { width: 50, left: pos - 25 }]}>
                  <View style={[styles.tickCentered, { backgroundColor: theme.colors.text }]}/>
                  <Text style={[styles.scaleText, { color: theme.colors.text }]}>
                    {formatScale ? formatScale(tick) : tick.toFixed(1)}
                  </Text>
                </View>);
            })}
          </View>)}

        {/* --- ПОЛЗУНОК --- */}
        <View style={[
            styles.thumb,
            {
                left: thumbLeft,
                width: thumbSize,
                height: thumbSize,
                borderRadius: thumbSize / 2,
                backgroundColor: sliderThumbColor,
            },
        ]} {...panResponder.panHandlers}>
          {thumbImage && (<Image source={thumbImage} style={[styles.thumbImage, thumbImageStyle]} resizeMode="contain"/>)}
        </View>
      </Pressable>

      {/* --- ТЕКУЩЕЕ ЗНАЧЕНИЕ --- */}
      {showCurrentValue && (<View style={styles.valueContainer}>
          <Text style={[styles.value, { color: theme.colors.text }, valueTextStyle]}>
            {formatValue ? `${formatValue(internalValue)}` : internalValue.toFixed(1)}
          </Text>
        </View>)}
    </View>);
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
