import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent } from "react-native";
import { IconFamilyType } from "./Icon";
export interface ButtonSwitchProps {
    onPress: () => void;
    onLongPress?: (event: GestureResponderEvent) => void;
    iconOffFamily?: IconFamilyType;
    nameIconOff?: string;
    colorIconOff?: string;
    textIconOff?: string;
    textOffStyle?: TextStyle;
    iconOnFamily?: IconFamilyType;
    nameIconOn: string;
    colorIconOn?: string;
    textIconOn?: string;
    textOnStyle?: TextStyle;
    sizeIcon?: number;
    pressed?: boolean;
    buttonStyle?: ViewStyle | ViewStyle[];
}
export default function ButtonSwitch({ onPress, onLongPress, iconOffFamily, nameIconOff, colorIconOff, textIconOff, textOffStyle, iconOnFamily, nameIconOn, colorIconOn, textIconOn, textOnStyle, sizeIcon, pressed: pressedProp, buttonStyle, }: ButtonSwitchProps): React.JSX.Element;
