import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
import LinearGradient from "./LinearGradient";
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
 * Преобразует число или процентную строку (`'13%'`) в пиксели относительно `referenceSize`.
 */
function resolveSizeValue(value, referenceSize, fallback) {
    if (value === undefined)
        return fallback;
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
function formatNumberClean(val) {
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
function Slider({ min = 0, max = 100, step = 1, value = 0, disabled = false, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, fillGradient, inactiveColor, overlayColor, thumbColor, thumbDotColor, thumbSize = 25, trackHeight = 10, fillHeight, borderRadius, trackImage, trackImageStyle, thumbImage, thumbImageStyle, showCurrentValue = false, showValueTooltip = "never", tooltipBackgroundColor, tooltipTextColor, tooltipStyle, showScale = false, tickCount = 5, minorTicks = 4, highlightPassedTicks = false, scaleTickColor, scaleMinorTickColor, scaleTextStyle, valueTextStyle, style, fillStyle, trackStyle, thumbStyle, trackPaddingLeft = 0, trackPaddingRight = 0, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const isDark = theme.mode === "dark";
    const [sliderWidth, setSliderWidth] = useState(0);
    const [internalValue, setInternalValue] = useState(value);
    const [isDragging, setIsDragging] = useState(false);
    const [tooltipWidth, setTooltipWidth] = useState(48);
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
    const activeH = resolveSizeValue(fillHeight, trackHeight, trackHeight);
    const flatThumbStyle = (StyleSheet.flatten(thumbStyle) || {});
    const tWidth = typeof flatThumbStyle.width === "number" ? flatThumbStyle.width : thumbSize;
    const tHeight = typeof flatThumbStyle.height === "number"
        ? flatThumbStyle.height
        : thumbSize;
    const flatFillStyle = (StyleSheet.flatten(fillStyle) || {});
    const fHeight = typeof flatFillStyle.height === "number" ? flatFillStyle.height : activeH;
    const resolvedPaddingLeft = resolveSizeValue(trackPaddingLeft, sliderWidth, 0);
    const resolvedPaddingRight = resolveSizeValue(trackPaddingRight, sliderWidth, 0);
    const percent = useMemo(() => {
        const range = max - min;
        if (range <= 0)
            return 0;
        return Math.min(Math.max((internalValue - min) / range, 0), 1);
    }, [internalValue, min, max]);
    const effectiveWidth = Math.max(0, sliderWidth - resolvedPaddingLeft - resolvedPaddingRight);
    const thumbCenter = sliderWidth > 0 && Number.isFinite(percent)
        ? resolvedPaddingLeft + percent * effectiveWidth
        : resolvedPaddingLeft;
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
        const clampedPos = Math.max(0, Math.min(pos - resolvedPaddingLeft, effectiveWidth));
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
    }, [effectiveWidth, max, min, step, resolvedPaddingLeft]);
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
            setIsDragging(true);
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
            setIsDragging(false);
            const finalVal = currentValueRef.current;
            callbacksRef.current.onFinish?.(finalVal);
            callbacksRef.current.onChangeEnd?.(finalVal);
        },
        onPanResponderTerminate: () => {
            if (disabled)
                return;
            setIsDragging(false);
            const finalVal = currentValueRef.current;
            callbacksRef.current.onFinish?.(finalVal);
            callbacksRef.current.onChangeEnd?.(finalVal);
        },
    }), [disabled, updateValueFromPosition]);
    // Основные и промежуточные деления шкалы
    const { majorTicks, minorTickPositions } = useMemo(() => {
        const majors = [];
        const minors = [];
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
            }
            else {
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
    const isTooltipVisible = showValueTooltip === true ||
        showValueTooltip === "always" ||
        (showValueTooltip === "dragging" && isDragging);
    const reserveTooltipSpace = showValueTooltip === true ||
        showValueTooltip === "always" ||
        showValueTooltip === "dragging";
    const resolvedTooltipBg = tooltipBackgroundColor ?? (isDark ? "#1E2433" : "#1F2937");
    const resolvedTooltipText = tooltipTextColor ?? "#FFFFFF";
    const resolvedMajorTickColor = scaleTickColor ?? (isDark ? "#94A3B8" : "#64748B");
    const resolvedMinorTickColor = scaleMinorTickColor ?? (isDark ? "#475569" : "#CBD5E1");
    const tooltipLeft = Math.max(0, Math.min(thumbCenter - tooltipWidth / 2, Math.max(0, sliderWidth - tooltipWidth)));
    const formattedTooltip = formatValue
        ? formatValue(internalValue)
        : formatNumberClean(internalValue);
    return (_jsxs(View, { testID: testID, accessible: true, accessibilityRole: "adjustable", accessibilityLabel: accessibilityLabel, accessibilityValue: { min, max, now: internalValue }, accessibilityState: { disabled }, style: [styles.container, disabled && styles.disabled, style], children: [reserveTooltipSpace ? (_jsx(View, { style: styles.tooltipTrack, pointerEvents: "none", children: isTooltipVisible && sliderWidth > 0 ? (_jsxs(View, { onLayout: (e) => {
                        const w = e.nativeEvent.layout.width;
                        if (w > 0 && Math.abs(w - tooltipWidth) > 1) {
                            setTooltipWidth(w);
                        }
                    }, style: [styles.tooltipAnchor, { left: tooltipLeft }], children: [_jsx(View, { style: [
                                styles.tooltipBubble,
                                {
                                    backgroundColor: resolvedTooltipBg,
                                    borderColor: isDark ? "#334155" : "transparent",
                                },
                                tooltipStyle,
                            ], children: _jsx(Text, { numberOfLines: 1, style: [styles.tooltipText, { color: resolvedTooltipText }], children: formattedTooltip }) }), _jsx(View, { style: [
                                styles.tooltipArrow,
                                { borderTopColor: resolvedTooltipBg },
                            ] })] })) : null })) : null, _jsxs(View, { ref: trackRef, collapsable: false, style: [
                    styles.trackContainer,
                    { height: Math.max(30, trackHeight, tHeight) },
                ], onLayout: handleLayout, ...panResponder.panHandlers, children: [_jsx(View, { pointerEvents: "none", style: [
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
                        ] }), useGradient ? (_jsx(View, { pointerEvents: "none", style: [
                            styles.trackLayer,
                            {
                                left: resolvedPaddingLeft,
                                width: activeFillWidth,
                                height: fHeight,
                                borderRadius: fillRadius,
                                marginTop: -fHeight / 2,
                                overflow: "hidden",
                            },
                            fillStyle,
                        ], children: _jsx(LinearGradient, { colors: fillGradient, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, style: { width: effectiveWidth, height: fHeight } }) })) : (_jsx(View, { pointerEvents: "none", style: [
                            styles.trackLayer,
                            {
                                left: resolvedPaddingLeft,
                                width: activeFillWidth,
                                backgroundColor: finalActiveColor,
                                height: fHeight,
                                borderRadius: fillRadius,
                                marginTop: -fHeight / 2,
                            },
                            fillStyle,
                        ] })), trackImage ? (_jsx(Image, { pointerEvents: "none", source: trackImage, style: [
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
                                right: resolvedPaddingRight,
                                height: trackHeight,
                                borderTopRightRadius: trackRadius,
                                borderBottomRightRadius: trackRadius,
                                marginTop: -trackHeight / 2,
                                backgroundColor: finalOverlayColor,
                            },
                        ] })) : null, _jsx(View, { pointerEvents: "none", style: [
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
                        ], children: thumbImage ? (_jsx(Image, { source: thumbImage, style: [styles.thumbImage, thumbImageStyle], resizeMode: "contain" })) : thumbDotColor ? (_jsx(View, { style: {
                                width: Math.max(6, Math.round(tWidth * 0.36)),
                                height: Math.max(6, Math.round(tHeight * 0.36)),
                                borderRadius: Math.round(tWidth * 0.18),
                                backgroundColor: thumbDotColor,
                            } })) : null })] }), showScale && sliderWidth > 0 ? (_jsxs(View, { pointerEvents: "none", style: styles.scaleContainer, children: [_jsxs(View, { style: styles.ticksRow, children: [minorTickPositions.map((tickVal, idx) => {
                                const ratio = (tickVal - min) / (max - min);
                                const pos = resolvedPaddingLeft + ratio * effectiveWidth;
                                const passed = highlightPassedTicks && tickVal <= internalValue;
                                return (_jsx(View, { style: [
                                        styles.minorTick,
                                        {
                                            left: pos - 0.75,
                                            backgroundColor: passed
                                                ? finalActiveColor
                                                : resolvedMinorTickColor,
                                        },
                                    ] }, `minor-${idx}`));
                            }), majorTicks.map((tickVal, idx) => {
                                const ratio = (tickVal - min) / (max - min);
                                const pos = resolvedPaddingLeft + ratio * effectiveWidth;
                                const passed = highlightPassedTicks && tickVal <= internalValue;
                                return (_jsx(View, { style: [
                                        styles.majorTick,
                                        {
                                            left: pos - 1.5,
                                            backgroundColor: passed
                                                ? finalActiveColor
                                                : resolvedMajorTickColor,
                                        },
                                    ] }, `major-${idx}`));
                            })] }), _jsx(View, { style: styles.labelsRow, children: majorTicks.map((tickVal, idx) => {
                            const isFirst = idx === 0;
                            const isLast = idx === majorTicks.length - 1;
                            const ratio = (tickVal - min) / (max - min);
                            const pos = resolvedPaddingLeft + ratio * effectiveWidth;
                            const label = formatScale
                                ? formatScale(tickVal)
                                : formatNumberClean(tickVal);
                            return (_jsx(Text, { numberOfLines: 1, style: [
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
                                ], children: label }, `label-${idx}`));
                        }) })] })) : null, showCurrentValue ? (_jsx(View, { style: styles.valueContainer, children: _jsx(Text, { style: [styles.value, { color: theme.colors.text }, valueTextStyle], children: formatValue
                        ? `${formatValue(internalValue)}`
                        : formatNumberClean(internalValue) }) })) : null] }));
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
