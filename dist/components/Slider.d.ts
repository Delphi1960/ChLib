import React from "react";
import { StyleProp, ViewStyle, TextStyle } from "react-native";
interface SliderProps {
    min?: number;
    max?: number;
    step?: number;
    value?: number;
    formatValue?: (progress: number) => string;
    formatScale?: (progress: number) => string;
    onChange?: (val: number) => void;
    onChangeEnd?: (val: number) => void;
    onStart?: (val: number) => void;
    onFinish?: (val: number) => void;
    showCurrentValue?: boolean;
    showScale?: boolean;
    tickCount?: number;
    style?: StyleProp<ViewStyle>;
    valueTextStyle?: StyleProp<TextStyle>;
    activeColor?: string;
    inactiveColor?: string;
    thumbColor?: string;
    thumbSize?: number;
    trackHeight?: number;
}
export default function Slider({ min, max, step, value, formatValue, formatScale, onChange, onChangeEnd, onStart, onFinish, activeColor, inactiveColor, thumbColor, thumbSize, showCurrentValue, showScale, tickCount, valueTextStyle, style, trackHeight, }: SliderProps): React.JSX.Element;
export {};
