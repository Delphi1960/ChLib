import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent } from "react-native";
export interface ButtonSwitchProps {
    onPress: () => void;
    onLongPress?: (event: GestureResponderEvent) => void;
    nameIconOff?: string;
    colorIconOff?: string;
    textIconOff?: string;
    textOffStyle?: TextStyle;
    nameIconOn: string;
    colorIconOn?: string;
    textIconOn?: string;
    textOnStyle?: TextStyle;
    sizeIcon?: number;
    pressed?: boolean;
    buttonStyle?: ViewStyle | ViewStyle[];
}
export default function ButtonSwitch({ onPress, onLongPress, nameIconOff, colorIconOff, textIconOff, textOffStyle, nameIconOn, colorIconOn, textIconOn, textOnStyle, sizeIcon, pressed: pressedProp, buttonStyle, }: ButtonSwitchProps): React.JSX.Element;
