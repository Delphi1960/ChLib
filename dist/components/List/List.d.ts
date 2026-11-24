import React, { ReactNode } from 'react';
import { ViewProps } from 'react-native';
export interface ListProps extends ViewProps {
    children?: ReactNode;
}
export default function List({ children, ...props }: ListProps): React.JSX.Element;
