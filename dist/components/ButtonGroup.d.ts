import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { ButtonProps } from './Button';
export type { ButtonProps };
export type ButtonGroupItem = Omit<ButtonProps, 'onPress'> & {
    onPress?: (index: number, button?: ButtonGroupItem) => void;
};
export type CommonButtonProps = Partial<Omit<ButtonProps, 'onPress' | 'title'>>;
export type ButtonGroupProps = {
    buttons: ButtonGroupItem[];
    orientation?: 'row' | 'col';
    selectedIndex?: number;
    selectedIndexes?: number[];
    multiSelect?: boolean;
    disabledIndexes?: number[];
    selectedButtonProps?: CommonButtonProps;
    onPress?: (index: number, button?: ButtonGroupItem) => void;
    onSelectIndexes?: (indexes: number[]) => void;
    containerStyle?: StyleProp<ViewStyle>;
    defaultButtonProps?: CommonButtonProps;
} & CommonButtonProps;
export default function ButtonGroup({ buttons, orientation, selectedIndex, selectedIndexes, multiSelect, disabledIndexes, selectedButtonProps, onPress, onSelectIndexes, containerStyle, defaultButtonProps, ...restCommonProps }: ButtonGroupProps): React.JSX.Element;
