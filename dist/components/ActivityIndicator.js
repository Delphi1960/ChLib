import { jsx as _jsx } from "react/jsx-runtime";
import { useEffect, useRef, useState } from 'react';
import { Animated, Easing, StyleSheet, View, } from 'react-native';
import ProgressBar from './ProgressBar';
import { useTheme } from '../theme/chlibTheme';
// Плавная функция сглаживания (нулевая скорость на концах)
function smoothStep(t) {
    return (1 - Math.cos(t * Math.PI)) / 2;
}
export default function ActivityIndicator({ size = 'small', color, activeColor, trackColor, inactiveColor, strokeWidth, fillHeight, animating = true, hidesWhenStopped = true, duration = 1400, minArc = 0.04, maxArc = 0.96, style, }) {
    const { theme } = useTheme();
    const arcDelta = maxArc - minArc;
    const expandDegrees = arcDelta * 360;
    const [currentArc, setCurrentArc] = useState(minArc);
    const [currentAngle, setCurrentAngle] = useState(0);
    const baseAngleRef = useRef(0);
    const cycleAnim = useRef(new Animated.Value(0)).current;
    const driftAnim = useRef(new Animated.Value(0)).current;
    // Размеры
    const pixelSize = typeof size === 'number'
        ? size
        : size === 'large'
            ? 60
            : 36;
    // Толщина линии кольца
    const ringStroke = fillHeight ?? strokeWidth ?? Math.max(3, Math.round(pixelSize / 10));
    const finalActiveColor = activeColor || color || theme.colors.primary;
    const finalInactiveColor = inactiveColor || trackColor || 'transparent';
    useEffect(() => {
        let isCancelled = false;
        if (!animating) {
            cycleAnim.setValue(0);
            driftAnim.setValue(0);
            baseAngleRef.current = 0;
            setCurrentArc(minArc);
            setCurrentAngle(0);
            return;
        }
        // Слушатель одного шага (расширение ➔ сжатие)
        const listenerId = cycleAnim.addListener(({ value: progress }) => {
            if (isCancelled)
                return;
            if (progress <= 0.5) {
                // Фаза 1: Расширение (хвост стоит, голова бежит вперёд почти до замыкания круга)
                const p = progress / 0.5;
                const eased = smoothStep(p);
                setCurrentArc(minArc + eased * arcDelta);
                setCurrentAngle(baseAngleRef.current);
            }
            else {
                // Фаза 2: Очистка (голова зафиксирована впереди, хвост догоняет её вперёд по кругу)
                const p = (progress - 0.5) / 0.5;
                const eased = smoothStep(p);
                setCurrentArc(maxArc - eased * arcDelta);
                setCurrentAngle(baseAngleRef.current + eased * expandDegrees);
            }
        });
        // Бесконечный цикл с продвижением базового угла
        const runCycle = () => {
            if (isCancelled)
                return;
            cycleAnim.setValue(0);
            Animated.timing(cycleAnim, {
                toValue: 1,
                duration,
                easing: Easing.linear,
                useNativeDriver: false,
            }).start(({ finished }) => {
                if (!finished || isCancelled)
                    return;
                // Продвигаем начальный угол на величину пройденной дуги
                baseAngleRef.current = (baseAngleRef.current + expandDegrees) % 360;
                runCycle();
            });
        };
        // Общее фоновое вращение для непрерывного движения по кругу
        const driftLoop = Animated.loop(Animated.timing(driftAnim, {
            toValue: 1,
            duration: duration * 2.5,
            easing: Easing.linear,
            useNativeDriver: true,
        }));
        runCycle();
        driftLoop.start();
        return () => {
            isCancelled = true;
            cycleAnim.removeListener(listenerId);
            cycleAnim.stopAnimation();
            driftLoop.stop();
        };
    }, [animating, duration, cycleAnim, driftAnim, minArc, maxArc, arcDelta, expandDegrees]);
    if (!animating && hidesWhenStopped) {
        return null;
    }
    // Общее непрерывное вращение
    const driftSpin = driftAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });
    return (_jsx(Animated.View, { style: [
            styles.container,
            {
                width: pixelSize,
                height: pixelSize,
                transform: [{ rotate: animating ? driftSpin : '0deg' }],
            },
            style,
        ], children: _jsx(View, { style: {
                width: pixelSize,
                height: pixelSize,
                transform: [{ rotate: `${currentAngle}deg` }],
            }, children: _jsx(ProgressBar, { mode: "circle", value: currentArc, min: 0, max: 1, height: pixelSize, fillHeight: ringStroke, activeColor: finalActiveColor, inactiveColor: finalInactiveColor, showValue: false }) }) }));
}
const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
