import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useMemo, useState } from "react";
import { View, Text, StyleSheet, Image, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
import LinearGradient from "./LinearGradient";
/**
 * Преобразует число или процентную строку (`'8%'`) в пиксели относительно `referenceSize`.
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
function ProgressBar({ mode = "bar", min = 0, max = 1, value, height = 8, fillHeight, trackPaddingLeft = 0, trackPaddingRight = 0, activeColor, fillGradient, inactiveColor, overlayColor, borderRadius, showValue = false, disabled = false, formatValue, style, valueTextStyle, trackStyle, progressStyle, fillStyle, trackImage, trackImageStyle, fillImage, fillImageStyle, imageStyle, accessibilityLabel, testID, }) {
    const { theme } = useTheme();
    const [barWidth, setBarWidth] = useState(0);
    // Определение цветов с фоллбэком на тему
    const finalActiveColor = activeColor || theme.colors.progress.activeColor;
    const finalInactiveColor = inactiveColor || theme.colors.progress.inactiveColor;
    // Безопасная нормализация значения (защита от NaN / Infinity)
    const clampedValue = useMemo(() => {
        const safeMin = Number.isFinite(min) ? min : 0;
        const safeMax = Number.isFinite(max) ? max : 1;
        const safeValue = Number.isFinite(value) ? value : safeMin;
        if (safeMax <= safeMin)
            return safeMin;
        return Math.min(Math.max(safeValue, safeMin), safeMax);
    }, [value, min, max]);
    const percent = useMemo(() => {
        const range = max - min;
        if (!Number.isFinite(range) || range <= 0)
            return 0;
        return (clampedValue - min) / range;
    }, [clampedValue, min, max]);
    // Форматирование текста
    const valueDisplay = useMemo(() => {
        if (formatValue) {
            return formatValue(clampedValue);
        }
        return `${Math.round(percent * 100)}%`;
    }, [percent, clampedValue, formatValue]);
    const handleLayout = (e) => {
        setBarWidth(e.nativeEvent.layout.width);
    };
    if (mode === "circle") {
        const size = Math.max(1, height);
        const strokeWidth = resolveSizeValue(fillHeight, size, Math.max(2, size / 10));
        const radius = size / 2;
        const rightRotation = Math.min(percent * 360, 180);
        const leftRotation = Math.max(0, percent * 360 - 180);
        return (_jsxs(View, { testID: testID, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: accessibilityLabel, accessibilityValue: { min, max, now: clampedValue }, accessibilityState: { disabled }, style: [
                styles.circleContainer,
                { width: size, height: size },
                disabled && styles.disabled,
                style,
            ], children: [_jsx(View, { style: [
                        styles.circleBase,
                        {
                            width: size,
                            height: size,
                            borderRadius: radius,
                            borderWidth: strokeWidth,
                            borderColor: finalInactiveColor,
                        },
                        trackStyle,
                    ] }), rightRotation > 0 && (_jsx(View, { style: [
                        styles.halfMask,
                        { left: size / 2, width: size / 2, height: size },
                    ], children: _jsx(View, { style: [
                            styles.circleRotator,
                            {
                                left: -size / 2,
                                width: size,
                                height: size,
                                transform: [{ rotate: `${rightRotation}deg` }],
                            },
                        ], children: _jsx(View, { style: [
                                styles.halfMask,
                                { left: 0, width: size / 2, height: size },
                            ], children: _jsx(View, { style: [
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
                                ] }) }) }) })), leftRotation > 0 && (_jsx(View, { style: [
                        styles.halfMask,
                        { left: 0, width: size / 2 + 1, height: size },
                    ], children: _jsx(View, { style: [
                            styles.circleRotator,
                            {
                                left: 0,
                                width: size,
                                height: size,
                                transform: [{ rotate: `${leftRotation}deg` }],
                            },
                        ], children: _jsx(View, { style: [
                                styles.halfMask,
                                { left: size / 2, width: size / 2, height: size },
                            ], children: _jsx(View, { style: [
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
                                ] }) }) }) })), showValue && (_jsx(Text, { style: [
                        styles.circleValueText,
                        { color: theme.colors.text },
                        valueTextStyle,
                    ], children: valueDisplay }))] }));
    }
    const resolvedPaddingLeft = resolveSizeValue(trackPaddingLeft, barWidth, 0);
    const resolvedPaddingRight = resolveSizeValue(trackPaddingRight, barWidth, 0);
    const effectiveWidth = Math.max(0, barWidth - resolvedPaddingLeft - resolvedPaddingRight);
    const activeH = resolveSizeValue(fillHeight, height, height);
    const inactiveHeight = trackImage ? activeH : height;
    const resolvedBorderRadius = borderRadius ?? (trackImage ? 0 : height / 2);
    const fillBorderRadius = Math.min(resolvedBorderRadius, activeH / 2);
    const useGradient = Boolean(fillGradient && fillGradient.length >= 2);
    return (_jsxs(View, { testID: testID, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: accessibilityLabel, accessibilityValue: { min, max, now: clampedValue }, accessibilityState: { disabled }, style: [styles.container, disabled && styles.disabled, style], children: [_jsxs(View, { onLayout: handleLayout, style: [styles.trackContainer, { height }], children: [_jsx(View, { style: [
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
                        ] }), _jsxs(View, { style: [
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
                        ], children: [useGradient && barWidth > 0 && (_jsx(LinearGradient, { colors: fillGradient, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, style: { width: effectiveWidth, height: activeH } })), fillImage && barWidth > 0 && (_jsx(Image, { source: fillImage, style: [
                                    styles.imageFull,
                                    { width: effectiveWidth }, // Растягиваем текстуру на полную ширину эффективного трека
                                    imageStyle,
                                    fillImageStyle,
                                ], resizeMode: "stretch" }))] }), overlayColor && (_jsx(View, { style: [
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
                        ] })), trackImage && (_jsx(Image, { source: trackImage, style: [styles.imageFull, imageStyle, trackImageStyle], resizeMode: "stretch" }))] }), showValue && (_jsx(Text, { style: [
                    styles.valueText,
                    { color: theme.colors.text },
                    valueTextStyle,
                ], children: valueDisplay }))] }));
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
