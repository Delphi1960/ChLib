import { ReactNode } from 'react';
import { ViewStyle } from 'react-native';
export interface TabViewItemProps {
    tabViewContainer?: ViewStyle;
    /** Содержимое вкладки */
    children: ReactNode;
}
export default function TabViewItem({ tabViewContainer, children, }: TabViewItemProps): import("react/jsx-runtime").JSX.Element;
