import React from "react";
import { ViewStyle, TextStyle, TextInputProps, StyleProp, NativeSyntheticEvent, TextInputFocusEventData } from "react-native";
interface InputProps extends TextInputProps {
    containerStyle?: StyleProp<ViewStyle>;
    inputContainerStyle?: StyleProp<ViewStyle>;
    inputStyle?: StyleProp<TextStyle>;
    label?: string;
    errorText?: string;
    onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
    onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
}
export default function Input({ containerStyle, inputContainerStyle, inputStyle, label, errorText, onFocus, onBlur, ...rest }: InputProps): React.JSX.Element;
export {};
