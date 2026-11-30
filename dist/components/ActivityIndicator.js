import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { memo, useEffect, useMemo, useRef } from 'react';
import { Animated, Easing, StyleSheet, View, } from 'react-native';
import { useTheme } from '../theme/chlibTheme';
// Количество шагов интерполяции на половину цикла для плавного smoothStep на нативном драйвере
const HALF_CYCLE_SAMPLES = 24;
// Плавная функция сглаживания (нулевая скорость на концах)
function smoothStep(t) {
    return (1 - Math.cos(t * Math.PI)) / 2;
}
/**
 * Круговой индикатор загрузки в стиле Material Design.
 * Реализован на чистых Animated.View (две полумаски) с useNativeDriver: true —
 * без react-native-svg и без вызовов setState во время анимации.
 */
function ActivityIndicator({ size = 'small', color, activeColor, trackColor, inactiveColor, strokeWidth, fillHeight, animating = true, hidesWhenStopped = true, duration = 1400, minArc = 0.04, maxArc = 0.96, accessibilityLabel = 'Загрузка', testID, style, }) {
    const { theme } = useTheme();
    // Валидация параметров дуги и длительности
    const safeMinArc = Math.min(Math.max(minArc, 0.01), 0.94);
    const safeMaxArc = Math.min(Math.max(maxArc, safeMinArc + 0.05), 0.99);
    const arcDelta = safeMaxArc - safeMinArc;
    const expandDegrees = arcDelta * 360;
    const safeDuration = Math.max(200, duration);
    // Размеры кольца
    const pixelSize = Math.max(8, typeof size === 'number' ? size : size === 'large' ? 60 : 36);
    const radius = pixelSize / 2;
    const ringStroke = fillHeight ?? strokeWidth ?? Math.max(3, Math.round(pixelSize / 10));
    const finalActiveColor = activeColor || color || theme.colors.activityIndicator.color;
    const finalInactiveColor = inactiveColor || trackColor || theme.colors.activityIndicator.trackColor;
    // Нативные анимированные значения (0 вызовов setState во время работы)
    const cycleAnim = useRef(new Animated.Value(0)).current;
    const baseAngleAnim = useRef(new Animated.Value(0)).current;
    const driftAnim = useRef(new Animated.Value(0)).current;
    const baseAngleRef = useRef(0);
    // Предвычисленные таблицы интерполяции для плавного роста/сжатия на UI-потоке
    const { inputRange, rightOutputRange, leftOutputRange, leftOpacityOutputRange, stepAngleOutputRange, } = useMemo(() => {
        const totalSamples = HALF_CYCLE_SAMPLES * 2;
        const inputs = [];
        const rightOutputs = [];
        const leftOutputs = [];
        const leftOpacities = [];
        const stepAngles = [];
        for (let i = 0; i <= totalSamples; i++) {
            const progress = i / totalSamples;
            inputs.push(progress);
            let arc;
            let stepDeg;
            if (progress <= 0.5) {
                // Фаза 1: Расширение (хвост стоит, голова бежит вперёд)
                const eased = smoothStep(progress / 0.5);
                arc = safeMinArc + eased * arcDelta;
                stepDeg = 0;
            }
            else {
                // Фаза 2: Очистка (голова фиксирована, хвост догоняет её вперёд)
                const eased = smoothStep((progress - 0.5) / 0.5);
                arc = safeMaxArc - eased * arcDelta;
                stepDeg = eased * expandDegrees;
            }
            const arcDeg = arc * 360;
            rightOutputs.push(`${Math.min(arcDeg, 180)}deg`);
            leftOutputs.push(`${Math.max(0, arcDeg - 180)}deg`);
            // Показываем левую полумаску только когда дуга > 180°, чтобы перекрытие в 1px не торчало при <= 180°
            leftOpacities.push(arcDeg > 180 ? 1 : 0);
            stepAngles.push(`${stepDeg}deg`);
        }
        return {
            inputRange: inputs,
            rightOutputRange: rightOutputs,
            leftOutputRange: leftOutputs,
            leftOpacityOutputRange: leftOpacities,
            stepAngleOutputRange: stepAngles,
        };
    }, [safeMinArc, safeMaxArc, arcDelta, expandDegrees]);
    useEffect(() => {
        let isCancelled = false;
        if (!animating) {
            cycleAnim.stopAnimation();
            driftAnim.stopAnimation();
            return;
        }
        // Бесконечный цикл роста/сжатия с продвижением базового угла
        const runCycle = () => {
            if (isCancelled)
                return;
            cycleAnim.setValue(0);
            Animated.timing(cycleAnim, {
                toValue: 1,
                duration: safeDuration,
                easing: Easing.linear,
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (!finished || isCancelled)
                    return;
                baseAngleRef.current = (baseAngleRef.current + expandDegrees) % 360;
                baseAngleAnim.setValue(baseAngleRef.current);
                runCycle();
            });
        };
        // Непрерывное фоновое вращение по кругу
        const driftLoop = Animated.loop(Animated.timing(driftAnim, {
            toValue: 1,
            duration: safeDuration * 2.5,
            easing: Easing.linear,
            useNativeDriver: true,
        }));
        runCycle();
        driftLoop.start();
        return () => {
            isCancelled = true;
            cycleAnim.stopAnimation();
            driftLoop.stop();
        };
    }, [animating, safeDuration, expandDegrees, cycleAnim, baseAngleAnim, driftAnim]);
    if (!animating && hidesWhenStopped) {
        return null;
    }
    // Нативные интерполяции всех углов
    const driftSpin = driftAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });
    const baseSpin = baseAngleAnim.interpolate({
        inputRange: [0, 360],
        outputRange: ['0deg', '360deg'],
    });
    const stepSpin = cycleAnim.interpolate({
        inputRange,
        outputRange: stepAngleOutputRange,
    });
    const rightRotation = cycleAnim.interpolate({
        inputRange,
        outputRange: rightOutputRange,
    });
    const leftRotation = cycleAnim.interpolate({
        inputRange,
        outputRange: leftOutputRange,
    });
    const leftOpacity = cycleAnim.interpolate({
        inputRange,
        outputRange: leftOpacityOutputRange,
    });
    return (
    /* Внешний статический контейнер — принимает пользовательский style без вращения фона/теней */
    _jsx(View, { testID: testID, accessible: true, accessibilityRole: "progressbar", accessibilityLabel: accessibilityLabel, accessibilityState: { busy: animating }, style: [styles.container, style], children: _jsx(Animated.View, { style: [
                styles.circleBox,
                {
                    width: pixelSize,
                    height: pixelSize,
                    transform: [{ rotate: driftSpin }],
                },
            ], children: _jsx(Animated.View, { style: [
                    styles.circleBox,
                    {
                        width: pixelSize,
                        height: pixelSize,
                        transform: [{ rotate: baseSpin }],
                    },
                ], children: _jsxs(Animated.View, { style: [
                        styles.circleBox,
                        {
                            width: pixelSize,
                            height: pixelSize,
                            transform: [{ rotate: stepSpin }],
                        },
                    ], children: [_jsx(View, { style: [
                                styles.circleBase,
                                {
                                    width: pixelSize,
                                    height: pixelSize,
                                    borderRadius: radius,
                                    borderWidth: ringStroke,
                                    borderColor: finalInactiveColor,
                                },
                            ] }), _jsx(View, { style: [
                                styles.halfMask,
                                { left: radius, width: radius, height: pixelSize },
                            ], children: _jsx(Animated.View, { style: [
                                    styles.circleRotator,
                                    {
                                        left: -radius,
                                        width: pixelSize,
                                        height: pixelSize,
                                        transform: [{ rotate: rightRotation }],
                                    },
                                ], children: _jsx(View, { style: [
                                        styles.halfMask,
                                        { left: 0, width: radius, height: pixelSize },
                                    ], children: _jsx(View, { style: [
                                            styles.circleRing,
                                            {
                                                left: 0,
                                                width: pixelSize,
                                                height: pixelSize,
                                                borderRadius: radius,
                                                borderWidth: ringStroke,
                                                borderColor: finalActiveColor,
                                            },
                                        ] }) }) }) }), _jsx(Animated.View, { style: [
                                styles.halfMask,
                                {
                                    left: 0,
                                    width: radius + 1,
                                    height: pixelSize,
                                    opacity: leftOpacity,
                                },
                            ], children: _jsx(Animated.View, { style: [
                                    styles.circleRotator,
                                    {
                                        left: 0,
                                        width: pixelSize,
                                        height: pixelSize,
                                        transform: [{ rotate: leftRotation }],
                                    },
                                ], children: _jsx(View, { style: [
                                        styles.halfMask,
                                        { left: radius, width: radius, height: pixelSize },
                                    ], children: _jsx(View, { style: [
                                            styles.circleRing,
                                            {
                                                left: -radius,
                                                width: pixelSize,
                                                height: pixelSize,
                                                borderRadius: radius,
                                                borderWidth: ringStroke,
                                                borderColor: finalActiveColor,
                                            },
                                        ] }) }) }) })] }) }) }) }));
}
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    circleBox: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleBase: {
        position: 'absolute',
    },
    halfMask: {
        position: 'absolute',
        overflow: 'hidden',
    },
    circleRotator: {
        position: 'absolute',
    },
    circleRing: {
        position: 'absolute',
    },
});
export default memo(ActivityIndicator);
