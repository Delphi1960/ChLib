import React, { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { ChTabItemProps } from "./TabItem";
/**
 * Пропсы панели вкладок (`Tabs.Tab`).
 */
export interface ChTabProps {
    /**
     * Индекс активной вкладки (0, 1, 2...).
     */
    value: number;
    /**
     * Коллбек при выборе другой вкладки.
     */
    onChange: (index: number) => void;
    /**
     * Вложенные элементы `Tabs.Tab.Item`.
     */
    children: ReactNode;
    /**
     * Стили контейнера панели вкладок (алиас: `style`).
     */
    styleTabContainer?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера панели вкладок (стандартный проп React Native).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Включает горизонтальную прокрутку вкладок с автоцентрированием активной вкладки.
     * @default false
     */
    scrollable?: boolean;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Панель заголовков вкладок (`Tabs.Tab`).
 * В режиме `scrollable={true}` автоматически прокручивает активную вкладку в видимую область
 * и всегда занимает 100% ширины экрана даже при коротких заголовках.
 */
declare function TabBase({ value, onChange, children, styleTabContainer, style, scrollable, testID, }: ChTabProps): React.JSX.Element;
declare const Tab: React.NamedExoticComponent<ChTabProps> & {
    readonly type: typeof TabBase;
} & {
    Item: React.MemoExoticComponent<({ title, isActive, disabled, onPress, onLayout, iconPosition, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, testID, }: ChTabItemProps) => React.JSX.Element>;
};
export default Tab;
