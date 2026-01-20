import React from "react";
import { ViewStyle, TextStyle, ImageSourcePropType, ImageStyle, StyleProp } from "react-native";
interface ProgressBarProps {
    /**
     * Текущее значение прогресса.
     * Должно быть в диапазоне от 0 до 1.
     */
    value: number;
    /**
     * Общая высота компонента (включая рамку/фон).
     * @default 8
     */
    height?: number;
    /**
     * Высота внутренней заливки (прогресса).
     * - Если не указано: равна `height` (100% высоты).
     * - Если меньше `height`: полоса будет уже и автоматически отцентрована по вертикали.
     * Полезно для эффекта "жидкости внутри трубки".
     */
    fillHeight?: number;
    /**
     * Цвет активной полосы (прогресса).
     * Отрисовывается на САМОМ НИЖНЕМ слое (Слой 1).
     */
    activeColor?: string;
    /**
     * Цвет фона трека (пустой части).
     * Отрисовывается под всем компонентом.
     */
    inactiveColor?: string;
    /**
     * Цвет "вуали" (тонировки).
     * Отрисовывается на СРЕДНЕМ слое (Слой 2):
     * - Поверх активной заливки (`activeColor`).
     * - Но ПОД рамкой (`trackImage`).
     *
     * Если не задан, слой вуали не отрисовывается.
     */
    overlayColor?: string;
    /**
     * Радиус закругления краев всего компонента.
     * @default height / 2
     */
    borderRadius?: number;
    /**
     * Флаг отображения текстового значения под баром.
     * @default false
     */
    showValue?: boolean;
    /**
     * Функция для форматирования текста значения.
     * Пример: `(val) => val.toFixed(1)`
     */
    formatValue?: (progress: number) => string;
    /** Стили внешнего контейнера. */
    style?: StyleProp<ViewStyle>;
    /** Стили текста значения. */
    valueTextStyle?: StyleProp<TextStyle>;
    /** Стили самого трека (контейнера полосы). */
    trackStyle?: StyleProp<ViewStyle>;
    /** Стили контейнера заливки. */
    progressStyle?: StyleProp<ViewStyle>;
    /**
     * Изображение рамки/трека.
     * Отрисовывается на САМОМ ВЕРХНЕМ слое (Слой 3).
     * Должно быть PNG с прозрачностью, чтобы сквозь него была видна заливка.
     */
    trackImage?: ImageSourcePropType;
    /**
     * Изображение текстуры заливки.
     * Отрисовывается внутри контейнера прогресса (Слой 1).
     */
    fillImage?: ImageSourcePropType;
    /** Общие стили для изображений (resizeMode и т.д.). */
    imageStyle?: StyleProp<ImageStyle>;
}
export default function ProgressBar({ value, height, fillHeight, activeColor, inactiveColor, overlayColor, borderRadius, showValue, formatValue, style, valueTextStyle, trackStyle, progressStyle, trackImage, fillImage, imageStyle, }: ProgressBarProps): React.JSX.Element;
export {};
