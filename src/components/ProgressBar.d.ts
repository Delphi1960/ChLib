import React from "react";
import { ViewStyle, TextStyle } from "react-native";
interface ProgressBarProps {
    /** Текущее значение. Должно быть в диапазоне от 0 до 1. */
    value: number;
    /** Высота прогресс-бара. */
    height?: number;
    /** Цвет активной части. */
    activeColor?: string;
    /** Цвет неактивной части. */
    inactiveColor?: string;
    /** Радиус закругления. */
    borderRadius?: number;
    /** Показывать ли текстовое значение. */
    showValue?: boolean;
    /** Форматтер значения. */
    formatValue?: (progress: number) => string;
    /** Стили контейнера. */
    style?: ViewStyle;
    /** Стили текста. */
    valueTextStyle?: TextStyle;
    /** Дополнительные стили для трека. */
    trackStyle?: ViewStyle;
    /** Дополнительные стили для прогресс-бара. */
    progressStyle?: ViewStyle;
}
export default function ProgressBar({ value, height, activeColor, inactiveColor, borderRadius, showValue, formatValue, style, valueTextStyle, trackStyle, progressStyle, }: ProgressBarProps): React.JSX.Element;
export {};
