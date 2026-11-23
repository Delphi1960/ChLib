import React, { useEffect, useRef, useState } from 'react';
import {
    StyleProp,
    ViewStyle,
    Animated,
    Easing,
    StyleSheet,
    View,
} from 'react-native';
import ProgressBar from './ProgressBar';
import { useTheme } from '../theme/chlibTheme';

export type ActivityIndicatorSize = 'small' | 'large' | number;

export interface ActivityIndicatorProps {
    /**
     * Размер индикатора: 'small' (36px), 'large' (60px) или число в пикселях.
     * @default 'small'
     */
    size?: ActivityIndicatorSize;

    /**
     * Основной цвет дуги.
     * По умолчанию берется primary цвет из темы.
     */
    color?: string;

    /**
     * Цвет дуги (алиас для color).
     */
    activeColor?: string;

    /**
     * Цвет фонового трека.
     * @default 'transparent'
     */
    trackColor?: string;

    /**
     * Цвет фонового трека (алиас для trackColor).
     */
    inactiveColor?: string;

    /**
     * Толщина кольца.
     * Если не указана, вычисляется автоматически пропорционально размеру.
     */
    strokeWidth?: number;

    /**
     * Толщина кольца (алиас для strokeWidth).
     */
    fillHeight?: number;

    /**
     * Запущена ли анимация.
     * @default true
     */
    animating?: boolean;

    /**
     * Скрывать ли индикатор при остановке (animating === false).
     * @default true
     */
    hidesWhenStopped?: boolean;

    /**
     * Длительность одного цикла роста и сжатия (в миллисекундах).
     * @default 1400
     */
    duration?: number;

    /**
     * Максимальная длина дуги при заполнении (доля от 0 до 1).
     * @default 0.96 (почти полный круг)
     */
    maxArc?: number;

    /**
     * Минимальная начальная длина дуги (доля от 0 до 1).
     * @default 0.04
     */
    minArc?: number;

    /**
     * Стили внешнего контейнера.
     */
    style?: StyleProp<ViewStyle>;
}

// Плавная функция сглаживания (нулевая скорость на концах)
function smoothStep(t: number): number {
    return (1 - Math.cos(t * Math.PI)) / 2;
}

export default function ActivityIndicator({
    size = 'small',
    color,
    activeColor,
    trackColor,
    inactiveColor,
    strokeWidth,
    fillHeight,
    animating = true,
    hidesWhenStopped = true,
    duration = 1400,
    minArc = 0.04,
    maxArc = 0.96,
    style,
}: ActivityIndicatorProps) {
    const { theme } = useTheme();

    const arcDelta = maxArc - minArc;
    const expandDegrees = arcDelta * 360;

    const [currentArc, setCurrentArc] = useState(minArc);
    const [currentAngle, setCurrentAngle] = useState(0);

    const baseAngleRef = useRef(0);
    const cycleAnim = useRef(new Animated.Value(0)).current;
    const driftAnim = useRef(new Animated.Value(0)).current;

    // Размеры
    const pixelSize =
        typeof size === 'number'
            ? size
            : size === 'large'
                ? 60
                : 36;

    // Толщина линии кольца
    const ringStroke =
        fillHeight ?? strokeWidth ?? Math.max(3, Math.round(pixelSize / 10));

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
            if (isCancelled) return;

            if (progress <= 0.5) {
                // Фаза 1: Расширение (хвост стоит, голова бежит вперёд почти до замыкания круга)
                const p = progress / 0.5;
                const eased = smoothStep(p);

                setCurrentArc(minArc + eased * arcDelta);
                setCurrentAngle(baseAngleRef.current);
            } else {
                // Фаза 2: Очистка (голова зафиксирована впереди, хвост догоняет её вперёд по кругу)
                const p = (progress - 0.5) / 0.5;
                const eased = smoothStep(p);

                setCurrentArc(maxArc - eased * arcDelta);
                setCurrentAngle(baseAngleRef.current + eased * expandDegrees);
            }
        });

        // Бесконечный цикл с продвижением базового угла
        const runCycle = () => {
            if (isCancelled) return;

            cycleAnim.setValue(0);
            Animated.timing(cycleAnim, {
                toValue: 1,
                duration,
                easing: Easing.linear,
                useNativeDriver: false,
            }).start(({ finished }) => {
                if (!finished || isCancelled) return;

                // Продвигаем начальный угол на величину пройденной дуги
                baseAngleRef.current = (baseAngleRef.current + expandDegrees) % 360;
                runCycle();
            });
        };

        // Общее фоновое вращение для непрерывного движения по кругу
        const driftLoop = Animated.loop(
            Animated.timing(driftAnim, {
                toValue: 1,
                duration: duration * 2.5,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        );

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

    return (
        <Animated.View
            style={[
                styles.container,
                {
                    width: pixelSize,
                    height: pixelSize,
                    transform: [{ rotate: animating ? driftSpin : '0deg' }],
                },
                style,
            ]}
        >
            <View
                style={{
                    width: pixelSize,
                    height: pixelSize,
                    transform: [{ rotate: `${currentAngle}deg` }],
                }}
            >
                <ProgressBar
                    mode="circle"
                    value={currentArc}
                    min={0}
                    max={1}
                    height={pixelSize}
                    fillHeight={ringStroke}
                    activeColor={finalActiveColor}
                    inactiveColor={finalInactiveColor}
                    showValue={false}
                />
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
    },
});
