import React from "react";
import { StyleProp, ViewStyle, TextStyle, DimensionValue } from "react-native";
interface DividerProps {
    title?: string;
    titleStyle?: StyleProp<TextStyle>;
    color?: string;
    textColor?: string;
    width?: DimensionValue;
    height?: DimensionValue;
    position?: "left" | "center" | "right";
    textPosition?: "left" | "center" | "right";
    style?: StyleProp<ViewStyle>;
    vertical?: boolean;
}
export default function Divider({ title, titleStyle, color, textColor, width, height, position, textPosition, style, vertical, }: DividerProps): React.JSX.Element;
export {};
