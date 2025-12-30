import React from "react";
import { StyleProp, ViewStyle, TextStyle } from "react-native";
interface SliderProps {
    min?: number;
    max?: number;
    step?: number;
    value?: number;
    /** Форматтер значения */
    formatValue?: (progress: number) => string;
    /** Форматтер шкалы */
    formatScale?: (progress: number) => string;
    onChange?: (val: number) => void;
    onChangeEnd?: (val: number) => void;
    onStart?: (val: number) => void;
    onFinish?: (val: number) => void;
    showCurrentValue?: boolean;
    /** Показывать шкалу делений */
    showScale?: boolean;
    /** Количество делений шкалы */
    tickCount?: number;
    /** Стили контейнера */
    style?: StyleProp<ViewStyle>;
    /** Стили текста значения */
    valueTextStyle?: StyleProp<TextStyle>;
    /** Цвет активной части трека */
    activeColor?: string;
    /** Цвет неактивной части трека */
    inactiveColor?: string;
    /** Цвет ползунка */
    thumbColor?: string;
    thumbSize?: number;
    trackHeight?: number;
}
export default function Slider({ min, max, step, value, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, thumbColor, thumbSize, showCurrentValue, showScale, tickCount, valueTextStyle, style, trackHeight, }: SliderProps): React.JSX.Element;
export {};
