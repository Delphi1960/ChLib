import React from 'react';
import { TextStyle } from 'react-native';
export interface ListItemProps {
    title: string;
    leftIcon?: string;
    leftIconSize?: number;
    leftIconColor?: string;
    leftIconStyle?: TextStyle;
    titleStyle?: TextStyle;
}
export default function ListItem({ title, leftIcon, leftIconSize, leftIconColor, leftIconStyle, titleStyle }: ListItemProps): React.JSX.Element;
