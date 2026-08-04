import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Pressable, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Slider({ min = 0, max = 100, step = 1, value = 0, disabled = false, // <--- Новый проп блокировки
formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, overlayColor, thumbColor, thumbSize = 25, trackHeight = 10, fillHeight, trackImage, trackImageStyle, thumbImage, thumbImageStyle, showCurrentValue = false, showScale = false, tickCount = 5, valueTextStyle, style, fillStyle, trackStyle, thumbStyle, trackPaddingLeft = 0, trackPaddingRight = 0, }) {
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
    const flatThumbStyle = StyleSheet.flatten(thumbStyle || {});
    const tWidth = flatThumbStyle.width ?? thumbSize;
    const tHeight = flatThumbStyle.height ?? thumbSize;
    const flatFillStyle = StyleSheet.flatten(fillStyle || {});
    const fHeight = flatFillStyle.height ?? activeH;
    const percent = useMemo(() => {
        const range = max - min;
        if (range <= 0)
            return 0;
        return Math.min(Math.max((internalValue - min) / range, 0), 1);
    }, [internalValue, min, max]);
    const effectiveWidth = Math.max(0, sliderWidth - trackPaddingLeft - trackPaddingRight);
    const thumbCenter = sliderWidth > 0 && Number.isFinite(percent)
        ? trackPaddingLeft + percent * effectiveWidth
        : trackPaddingLeft;
    const thumbLeft = thumbCenter - tWidth / 2;
    const handleLayout = (e) => {
        setSliderWidth(e.nativeEvent.layout.width);
        e.target.measure?.((_x, _y, _w, _h, pageX) => {
            trackX.current = pageX;
        });
    };
    const updateValueFromPosition = (pos) => {
        const clampedPos = Math.max(0, Math.min(pos - trackPaddingLeft, effectiveWidth));
        const range = max - min;
        const raw = effectiveWidth > 0 ? ((clampedPos / effectiveWidth) * range) / step : 0;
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
    }), [internalValue, sliderWidth, min, max, step, disabled, trackPaddingLeft, effectiveWidth]);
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
    return (_jsxs(View, { style: [styles.container, style], children: [_jsxs(Pressable, { style: styles.trackContainer, onLayout: handleLayout, disabled: disabled, onPress: (e) => {
                    if (disabled)
                        return;
                    const pos = e.nativeEvent.locationX;
                    const newValue = updateValueFromPosition(pos);
                    onStart?.(newValue);
                    onFinish?.(newValue);
                    onChangeEnd?.(newValue);
                }, children: [_jsx(View, { style: [
                            styles.trackLayer,
                            { left: trackPaddingLeft, width: effectiveWidth, backgroundColor: finalInactiveColor },
                            trackStyle,
                        ] }), _jsx(View, { style: [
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
                        ] }), trackImage && (_jsx(Image, { source: trackImage, style: [styles.trackLayer, { width: sliderWidth }, trackImageStyle], resizeMode: "stretch" })), _jsx(View, { style: [
                            styles.overlayLayer,
                            {
                                left: thumbCenter,
                                right: trackPaddingRight,
                                backgroundColor: finalOverlayColor,
                            },
                        ] }), showScale && sliderWidth > 0 && (_jsx(View, { style: styles.scaleAbsoluteContainer, children: ticks.map((tick, i) => {
                            const pos = trackPaddingLeft + ((tick - min) / (max - min)) * effectiveWidth;
                            return (_jsxs(View, { style: [
                                    styles.scaleItemAbsolute,
                                    { width: 50, left: pos - 25 },
                                ], children: [_jsx(View, { style: [
                                            styles.tickCentered,
                                            { backgroundColor: theme.colors.text },
                                        ] }), _jsx(Text, { style: [styles.scaleText, { color: theme.colors.text }], children: formatScale ? formatScale(tick) : tick.toFixed(1) })] }, i));
                        }) })), _jsx(View, { style: [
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
                        ], ...panResponder.panHandlers, children: thumbImage && (_jsx(Image, { source: thumbImage, style: [styles.thumbImage, thumbImageStyle], resizeMode: "contain" })) })] }), showCurrentValue && (_jsx(View, { style: styles.valueContainer, children: _jsx(Text, { style: [styles.value, { color: theme.colors.text }, valueTextStyle], children: formatValue
                        ? `${formatValue(internalValue)}`
                        : internalValue.toFixed(1) }) }))] }));
}
