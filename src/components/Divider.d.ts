import React from "react";
import { StyleProp, ViewStyle, TextStyle, DimensionValue } from "react-native";
interface DividerProps {
    title?: string;
    titleStyle?: StyleProp<TextStyle>;
    color?: string;
    textColor?: string;
    width?: DimensionValue;
    height?: number;
    position?: "left" | "center" | "right";
    textPosition?: "left" | "center" | "right";
    style?: StyleProp<ViewStyle>;
}
export default function Divider({ title, titleStyle, color, textColor, width, height, position, textPosition, style, }: DividerProps): React.JSX.Element;
export {};
