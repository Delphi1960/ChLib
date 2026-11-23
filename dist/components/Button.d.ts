import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent, ImageSourcePropType, ImageStyle } from "react-native";
export type ButtonProps = {
    title?: string;
    onPress: (event: GestureResponderEvent) => void;
    buttonStyle?: ViewStyle | ViewStyle[];
    textStyle?: TextStyle | TextStyle[];
    isActive?: boolean;
    iconName?: string;
    iconFamily?: string;
    iconSize?: number;
    iconColor?: string;
    imageSource?: ImageSourcePropType;
    imageStyle?: ImageStyle;
    iconPosition?: "left" | "right";
    disabled?: boolean;
    styleDisabled?: ViewStyle | ViewStyle[];
    mode?: "text" | "outlined" | "standart" | "icon" | "image";
};
export default function Button({ title, onPress, buttonStyle, textStyle, isActive, iconName, iconFamily, iconSize, iconColor, imageSource, // <-- Новое свойство
imageStyle, // <-- Новое свойство
iconPosition, disabled, styleDisabled, mode, }: ButtonProps): React.JSX.Element;
