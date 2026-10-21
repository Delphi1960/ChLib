import React from 'react';
import { ImageProps, StyleProp, ViewStyle } from 'react-native';
type Props = Omit<ImageProps, 'children' | 'style'> & {
    children?: React.ReactNode;
    style?: StyleProp<ViewStyle>;
};
export default function ImageBackground({ children, style, resizeMode, ...imageProps }: Props): React.JSX.Element;
export {};
