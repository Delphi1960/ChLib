import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent } from "react-native";
type Props = {
    title?: string;
    onPress: (event: GestureResponderEvent) => void;
    buttonStyle?: ViewStyle | ViewStyle[];
    textStyle?: TextStyle | TextStyle[];
    isActive?: boolean;
    iconName?: string;
    iconFamily?: string;
    iconSize?: number;
    iconColor?: string;
    iconPosition?: "left" | "right";
    disabled?: boolean;
    styleDisabled?: ViewStyle | ViewStyle[];
    mode?: "text" | "outlined" | "standart" | "icon";
};
export default function Button({ title, onPress, buttonStyle, textStyle, isActive, iconName, iconFamily, iconSize, iconColor, iconPosition, disabled, styleDisabled, mode, }: Props): React.JSX.Element;
export {};
