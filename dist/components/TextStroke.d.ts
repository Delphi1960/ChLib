import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
type Props = {
    children: React.ReactNode;
    color: string;
    stroke?: number;
    style?: StyleProp<ViewStyle>;
};
export default function TextStroke({ children, color, stroke, style, }: Props): React.JSX.Element;
export {};
