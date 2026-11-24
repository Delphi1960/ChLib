import React, { ReactNode } from 'react';
import { View, ViewProps } from 'react-native';

export interface ListProps extends ViewProps {
    children?: ReactNode;
}

export default function List({ children, ...props }: ListProps) {
    return <View {...props}>{children}</View>;
}