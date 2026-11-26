import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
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
     * Описание для скринридеров (TalkBack / VoiceOver).
     * @default 'Загрузка'
     */
    accessibilityLabel?: string;
    /**
     * Идентификатор для тестирования.
     */
    testID?: string;
    /**
     * Стили внешнего статического контейнера.
     */
    style?: StyleProp<ViewStyle>;
}
/**
 * Круговой индикатор загрузки в стиле Material Design.
 * Реализован на чистых Animated.View (две полумаски) с useNativeDriver: true —
 * без react-native-svg и без вызовов setState во время анимации.
 */
declare function ActivityIndicator({ size, color, activeColor, trackColor, inactiveColor, strokeWidth, fillHeight, animating, hidesWhenStopped, duration, minArc, maxArc, accessibilityLabel, testID, style, }: ActivityIndicatorProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof ActivityIndicator>;
export default _default;
