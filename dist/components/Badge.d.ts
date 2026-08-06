import React from 'react';
import { StyleProp, ViewStyle, TextStyle } from 'react-native';
export interface BadgeProps {
    /**
     * Whether the badge is visible
     */
    visible?: boolean;
    /**
     * Content of the `Badge`.
     */
    children?: React.ReactNode;
    /**
     * Size of the `Badge`.
     */
    size?: number;
    /**
     * Style for the container view
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Style for the text
     */
    textStyle?: StyleProp<TextStyle>;
    /**
     * Background color of the badge
     */
    backgroundColor?: string;
    /**
     * Text color of the badge
     */
    textColor?: string;
}
declare const Badge: ({ children, size, visible, style, textStyle, backgroundColor, textColor, }: BadgeProps) => React.JSX.Element;
export default Badge;
