import React, { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
export interface TabViewItemProps {
    /** Стили контейнера вкладки */
    tabViewContainer?: StyleProp<ViewStyle>;
    /** Включает вертикальную прокрутку содержимого вкладки */
    scrollable?: boolean;
    /** Стили contentContainerStyle для ScrollView (когда scrollable={true}) */
    contentContainerStyle?: StyleProp<ViewStyle>;
    /** Показывать ли вертикальный индикатор прокрутки */
    showsVerticalScrollIndicator?: boolean;
    /** Содержимое вкладки */
    children: ReactNode;
}
export default function TabViewItem({ tabViewContainer, scrollable, contentContainerStyle, showsVerticalScrollIndicator, children, }: TabViewItemProps): React.JSX.Element;
