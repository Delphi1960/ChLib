import React, { useEffect, useMemo, useRef, useState } from "react";
import { View, Text, StyleSheet, PanResponder, Pressable, } from "react-native";
import { useTheme } from "../theme/chlibTheme";
export default function Slider({ min = 0, max = 100, step = 1, value = 0, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, thumbColor, thumbSize = 20, showCurrentValue = false, showScale = false, tickCount = 5, valueTextStyle, style, trackHeight = 4, }) {
    const { theme } = useTheme();
    const [sliderWidth, setSliderWidth] = useState(0);
    const [internalValue, setInternalValue] = useState(value);
    const trackX = useRef(0);
    // Синхронизация при изменении value извне
    useEffect(() => {
        if (Number.isFinite(value)) {
            setInternalValue(value);
        }
    }, [value]);
    const sliderActiveColor = activeColor || theme.colors.slider.activeColor;
    const sliderInactiveColor = inactiveColor || theme.colors.slider.inactiveColor;
    const sliderThumbColor = thumbColor || theme.colors.slider.thumbColor;
    // Процент заполнения
    const percent = useMemo(() => {
        const range = max - min;
        if (range <= 0) {
            return 0;
        }
        return Math.min(Math.max((internalValue - min) / range, 0), 1);
    }, [internalValue, min, max]);
    // Центр ползунка (не зависит от его размера)
    const thumbCenter = sliderWidth > 0 && Number.isFinite(percent) ? percent * sliderWidth : 0;
    // Сдвигаем ползунок так, чтобы центр совпадал с thumbCenter
    const thumbLeft = thumbCenter - thumbSize / 2;
    // Обновляем ширину трека
    const handleLayout = (e) => {
        var _a, _b;
        setSliderWidth(e.nativeEvent.layout.width);
        (_b = (_a = e.target).measure) === null || _b === void 0 ? void 0 : _b.call(_a, (_x, _y, _w, _h, pageX) => {
            trackX.current = pageX;
        });
    };
    // Обновляем значение из позиции (работаем через центр ползунка)
    const updateValueFromPosition = (pos) => {
        const clampedPos = Math.max(0, Math.min(pos, sliderWidth));
        const range = max - min;
        const raw = ((clampedPos / sliderWidth) * range) / step;
        const newValue = Math.round(raw) * step + min;
        const clampedValue = Math.max(min, Math.min(newValue, max));
        setInternalValue(clampedValue);
        onChange === null || onChange === void 0 ? void 0 : onChange(clampedValue);
        return clampedValue;
    };
    const panResponder = useMemo(() => PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderGrant: (e) => {
            const centerX = e.nativeEvent.pageX - trackX.current;
            const startValue = updateValueFromPosition(centerX);
            onStart === null || onStart === void 0 ? void 0 : onStart(startValue);
        },
        onPanResponderMove: (e) => {
            const centerX = e.nativeEvent.pageX - trackX.current;
            updateValueFromPosition(centerX);
        },
        onPanResponderRelease: () => {
            onFinish === null || onFinish === void 0 ? void 0 : onFinish(internalValue);
            onChangeEnd === null || onChangeEnd === void 0 ? void 0 : onChangeEnd(internalValue);
        },
    }), [internalValue, sliderWidth, min, max, step]);
    // Формируем массив делений шкалы
    const ticks = useMemo(() => {
        const arr = [];
        const range = max - min;
        if (showScale && range > 0) {
            if (tickCount > 1) {
                for (let i = 0; i < tickCount; i++) {
                    const t = min + (i * range) / (tickCount - 1);
                    arr.push(t);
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
        },
        trackContainer: {
            width: "100%",
            height: 30,
            justifyContent: "center",
        },
        track: {
            position: "absolute",
            height: trackHeight,
            width: "100%",
            borderRadius: 2,
        },
        trackFill: {
            position: "absolute",
            height: trackHeight,
            borderRadius: 4,
        },
        thumb: {
            position: "absolute",
            elevation: 6,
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
    return (React.createElement(View, { style: [styles.container, style] },
        React.createElement(Pressable, { style: styles.trackContainer, onLayout: handleLayout, onPress: (e) => {
                const pos = e.nativeEvent.locationX;
                const newValue = updateValueFromPosition(pos);
                onStart === null || onStart === void 0 ? void 0 : onStart(newValue);
                onFinish === null || onFinish === void 0 ? void 0 : onFinish(newValue);
            } },
            React.createElement(View, { style: [styles.track, { width: sliderWidth, backgroundColor: sliderInactiveColor }] }),
            React.createElement(View, { style: [styles.trackFill, { width: thumbCenter, backgroundColor: sliderActiveColor }] }),
            showScale && sliderWidth > 0 && (React.createElement(View, { style: styles.scaleAbsoluteContainer }, ticks.map((tick, i) => {
                const pos = ((tick - min) / (max - min)) * sliderWidth;
                const LABEL_CONTAINER_WIDTH = 50;
                return (React.createElement(View, { key: i, style: [
                        styles.scaleItemAbsolute,
                        {
                            width: LABEL_CONTAINER_WIDTH,
                            left: pos - LABEL_CONTAINER_WIDTH / 2,
                        },
                    ] },
                    React.createElement(View, { style: [styles.tickCentered, { backgroundColor: theme.colors.text }] }),
                    React.createElement(Text, { style: [styles.scaleText, { color: theme.colors.text }] }, formatScale ? formatScale(tick) : tick.toFixed(1))));
            }))),
            React.createElement(View, Object.assign({ style: [
                    styles.thumb,
                    {
                        left: thumbLeft,
                        width: thumbSize,
                        height: thumbSize,
                        borderRadius: thumbSize / 2,
                        backgroundColor: sliderThumbColor,
                    },
                ] }, panResponder.panHandlers))),
        showCurrentValue && (React.createElement(View, { style: styles.valueContainer },
            React.createElement(Text, { style: [styles.value, { color: theme.colors.text }, valueTextStyle] }, formatValue ? `${formatValue(internalValue)} — ${formatValue(max)}` : internalValue.toFixed(1))))));
}
