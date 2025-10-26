import React from "react";
import { ViewStyle, TextStyle, TextInputProps } from "react-native";
interface InputProps extends TextInputProps {
    containerStyle?: ViewStyle | ViewStyle[];
    inputContainerStyle?: ViewStyle | ViewStyle[];
    inputStyle?: TextStyle | TextStyle[];
    label?: string;
    errorText?: string;
}
export default function Input({ containerStyle, inputContainerStyle, inputStyle, label, errorText, ...rest }: InputProps): React.JSX.Element;
export {};
