import React, { ReactElement } from "react";
import { ViewStyle } from "react-native";
import TabItem, { ChTabItemProps } from "./TabItem";
export interface ChTabProps {
    /** Индекс активного таба */
    value: number;
    /** Обработка смены вкладки */
    onChange: (index: number) => void;
    /** Вложенные элементы ChTab.Item */
    children: ReactElement<ChTabItemProps> | ReactElement<ChTabItemProps>[];
    /** Стиль контейнера */
    styleTabContainer?: ViewStyle;
    /** Горизонтальная прокрутка */
    scrollable?: boolean;
}
declare function Tab({ value, onChange, children, styleTabContainer, scrollable }: ChTabProps): React.JSX.Element;
declare namespace Tab {
    var Item: typeof TabItem;
}
export default Tab;
