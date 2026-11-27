import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
/**
 * Округляет значение с учётом количества знаков после запятой в `step`,
 * чтобы избежать артефактов плавающей точки вроде `0.30000000000000004`.
 */
function roundToStepPrecision(val, step) {
    const stepStr = step.toString();
    const decimalIdx = stepStr.indexOf(".");
    if (decimalIdx === -1)
        return Math.round(val);
    const precision = stepStr.length - decimalIdx - 1;
    return Number(val.toFixed(Math.min(precision, 6)));
}
/**
 * Многослойный настраиваемый слайдер с поддержкой шага (`step`), шкалы (`showScale`),
 * кастомных изображений трека/ползунка (`trackImage`, `thumbImage`), вуали (`overlayColor`),
 * блокировки (`disabled`) и автоматической адаптацией к теме.
 */
function Slider({ min = 0, max = 100, step = 1, value = 0, disabled = false, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, overlayColor, thumbColor, thumbSize = 25, trackHeight = 10, fillHeight, trackImage, trackImageStyle, thumbImage, thumbImageStyle, showCurrentValue = false, showScale = false, tickCount = 5, valueTextStyle, style, fillStyle, trackStyle, thumbStyle, trackPaddingLeft = 0, trackPaddingRight = 0, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const [sliderWidth, setSliderWidth] = useState(0);
    const [internalValue, setInternalValue] = useState(value);
    // Ref для актуального значения, контейнера трека и коллбеков
    const trackRef = useRef(null);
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
    const sliderThumbColor = thumbColor || (thumbImage ? "transparent" : theme.colors.slider.thumbColor);
    // --- ГЕОМЕТРИЯ ---
    const activeH = fillHeight !== undefined ? fillHeight : trackHeight;
    const flatThumbStyle = (StyleSheet.flatten(thumbStyle) || {});
    const tWidth = typeof flatThumbStyle.width === "number" ? flatThumbStyle.width : thumbSize;
    const tHeight = typeof flatThumbStyle.height === "number"
        ? flatThumbStyle.height
        : thumbSize;
    const flatFillStyle = (StyleSheet.flatten(fillStyle) || {});
    const fHeight = typeof flatFillStyle.height === "number" ? flatFillStyle.height : activeH;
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
        trackRef.current?.measureInWindow((x) => {
            if (Number.isFinite(x)) {
                trackX.current = x;
            }
        });
    };
    // Вычисление и обновление значения по координате X относительно левого края трека
    const updateValueFromPosition = useCallback((pos) => {
        const clampedPos = Math.max(0, Math.min(pos - trackPaddingLeft, effectiveWidth));
        const range = max - min;
        const ratio = effectiveWidth > 0 ? clampedPos / effectiveWidth : 0;
        let newValue;
        if (step > 0) {
            const raw = (ratio * range) / step;
            newValue = roundToStepPrecision(Math.round(raw) * step + min, step);
        }
        else {
            newValue = min + ratio * range;
        }
        const clampedValue = Math.max(min, Math.min(newValue, max));
        currentValueRef.current = clampedValue;
        setInternalValue(clampedValue);
        callbacksRef.current.onChange?.(clampedValue);
        return clampedValue;
    }, [effectiveWidth, max, min, step, trackPaddingLeft]);
    // Единый PanResponder на весь трек: обрабатывает и клик, и перетаскивание,
    // измеряет актуальную позицию trackRef при старте (корректно работает внутри TabView/ScrollView)
    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => !disabled,
        onMoveShouldSetPanResponder: () => !disabled,
        onPanResponderTerminationRequest: () => false,
        onShouldBlockNativeResponder: () => true,
        onPanResponderGrant: (e) => {
            if (disabled)
                return;
            const touchPageX = e.nativeEvent.pageX;
            const touchLocationX = e.nativeEvent.locationX;
            if (trackRef.current?.measureInWindow) {
                trackRef.current.measureInWindow((x) => {
                    if (Number.isFinite(x)) {
                        trackX.current = x;
                        const startValue = updateValueFromPosition(touchPageX - x);
                        callbacksRef.current.onStart?.(startValue);
                    }
                    else {
                        const startValue = updateValueFromPosition(touchLocationX);
                        callbacksRef.current.onStart?.(startValue);
                    }
                });
            }
            else {
                const startValue = updateValueFromPosition(touchLocationX);
                callbacksRef.current.onStart?.(startValue);
            }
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
            const finalVal = currentValueRef.current;
            callbacksRef.current.onFinish?.(finalVal);
            callbacksRef.current.onChangeEnd?.(finalVal);
        },
        onPanResponderTerminate: () => {
            if (disabled)
                return;
            const finalVal = currentValueRef.current;
            callbacksRef.current.onFinish?.(finalVal);
            callbacksRef.current.onChangeEnd?.(finalVal);
        },
    }), [disabled, updateValueFromPosition]);
    // Деления шкалы (тики)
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
    const trackRadius = trackImage ? 0 : trackHeight / 2;
    return (_jsxs(View, { testID: testID, accessible: true, accessibilityRole: "adjustable", accessibilityLabel: accessibilityLabel, accessibilityValue: { min, max, now: internalValue }, accessibilityState: { disabled }, style: [styles.container, disabled && styles.disabled, style], children: [_jsxs(View, { ref: trackRef, collapsable: false, style: [
                    styles.trackContainer,
                    { height: Math.max(30, trackHeight) },
                ], onLayout: handleLayout, ...panResponder.panHandlers, children: [_jsx(View, { pointerEvents: "none", style: [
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
                        ] }), _jsx(View, { pointerEvents: "none", style: [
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
                        ] }), trackImage ? (_jsx(Image, { pointerEvents: "none", source: trackImage, style: [
                            styles.trackLayer,
                            {
                                width: sliderWidth,
                                height: trackHeight,
                                marginTop: -trackHeight / 2,
                            },
                            trackImageStyle,
                        ], resizeMode: "stretch" })) : null, finalOverlayColor !== "transparent" ? (_jsx(View, { pointerEvents: "none", style: [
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
                        ] })) : null, showScale && sliderWidth > 0 ? (_jsx(View, { pointerEvents: "none", style: styles.scaleAbsoluteContainer, children: ticks.map((tick, i) => {
                            const pos = trackPaddingLeft +
                                ((tick - min) / (max - min)) * effectiveWidth;
                            return (_jsxs(View, { style: [
                                    styles.scaleItemAbsolute,
                                    { width: 50, left: pos - 25 },
                                ], children: [_jsx(View, { style: [
                                            styles.tickCentered,
                                            { backgroundColor: theme.colors.text },
                                        ] }), _jsx(Text, { style: [styles.scaleText, { color: theme.colors.text }], children: formatScale ? formatScale(tick) : tick.toFixed(1) })] }, i));
                        }) })) : null, _jsx(View, { pointerEvents: "none", style: [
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
                        ], children: thumbImage ? (_jsx(Image, { source: thumbImage, style: [styles.thumbImage, thumbImageStyle], resizeMode: "contain" })) : null })] }), showCurrentValue ? (_jsx(View, { style: showScale ? styles.valueContainerWithScale : styles.valueContainer, children: _jsx(Text, { style: [styles.value, { color: theme.colors.text }, valueTextStyle], children: formatValue
                        ? `${formatValue(internalValue)}`
                        : internalValue.toFixed(1) }) })) : null] }));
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
