import { ReactNode } from "react";
import { ViewStyle, TextStyle } from "react-native";
export interface ChTabItemProps {
    /** Текст вкладки */
    title: string;
    /** Активная ли вкладка */
    isActive?: boolean;
    /** Обработка нажатия */
    onPress?: () => void;
    /** Стиль контейнера */
    itemStyle?: ViewStyle;
    activeItemStyle?: ViewStyle;
    /** Стиль текста */
    itemTextStyle?: TextStyle;
    activeItemTextStyle?: TextStyle;
    children?: ReactNode;
}
export default function ChTabItem({ title, isActive, onPress, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, }: ChTabItemProps): import("react/jsx-runtime").JSX.Element;
