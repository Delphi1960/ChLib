import React, { ReactNode } from "react";
import { ViewStyle, TextStyle, LayoutChangeEvent } from "react-native";
export interface ChTabItemProps {
    /** Текст вкладки */
    title: string;
    /** Активная ли вкладка */
    isActive?: boolean;
    /** Обработка нажатия */
    onPress?: () => void;
    /** Коллбек измерения размеров/позиции вкладки (используется Tab для автопрокрутки) */
    onLayout?: (event: LayoutChangeEvent) => void;
    /** Стиль контейнера */
    itemStyle?: ViewStyle;
    activeItemStyle?: ViewStyle;
    /** Стиль текста */
    itemTextStyle?: TextStyle;
    activeItemTextStyle?: TextStyle;
    children?: ReactNode;
}
export default function ChTabItem({ title, isActive, onPress, onLayout, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, }: ChTabItemProps): React.JSX.Element;
