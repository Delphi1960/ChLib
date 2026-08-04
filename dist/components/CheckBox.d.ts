import React from "react";
import { ViewStyle, TextStyle, GestureResponderEvent } from "react-native";
interface CheckBoxProps {
    checked: boolean;
    onPress: (event: GestureResponderEvent) => void;
    label?: string;
    containerStyle?: ViewStyle | ViewStyle[];
    type?: "radio" | "checkbox";
    boxStyle?: ViewStyle | ViewStyle[];
    labelStyle?: TextStyle | TextStyle[];
    checkedIconName?: string;
    uncheckedIconName?: string;
    iconFamily?: string;
    iconSize?: number;
    iconColor?: string;
    disabled?: boolean;
    styleDisabled?: ViewStyle | ViewStyle[];
    disabledLabelStyle?: TextStyle | TextStyle[];
}
export default function CheckBox({ checked, onPress, label, containerStyle, type, boxStyle, labelStyle, checkedIconName, uncheckedIconName, iconFamily, iconSize, iconColor, disabled, styleDisabled, disabledLabelStyle, }: CheckBoxProps): React.JSX.Element;
export {};
