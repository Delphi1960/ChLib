import React, { ReactNode } from "react";
import { StyleProp, ViewStyle } from "react-native";
/**
 * Пропсы компонента TabView.
 */
export interface TabViewProps {
    /**
     * Индекс активной вкладки (0, 1, 2...).
     */
    value: number;
    /**
     * Коллбек при переключении вкладки свайпом.
     */
    onChange?: (index: number) => void;
    /**
     * Вложенные страницы (`Tabs.TabView.Item`).
     */
    children: ReactNode;
    /**
     * Разрешить переключение вкладок свайпом.
     * @default true
     */
    swipeEnabled?: boolean;
    /**
     * Стили внешнего контейнера TabView.
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Включает ленивый рендер страниц вкладок.
     * @default false
     */
    lazy?: boolean;
    /**
     * Сколько соседних страниц слева и справа от активной подгружать заранее (при `lazy={true}`).
     * @default 1
     */
    lazyPreloadDistance?: number;
    /**
     * Размонтировать ли страницы, вышедшие за пределы окна `lazyPreloadDistance` (при `lazy={true}`).
     * При `false` уже загруженные страницы остаются в памяти.
     * @default false
     */
    unmountInactive?: boolean;
    /**
     * Опциональная заглушка для ещё не загруженных (или размонтированных) страниц при `lazy={true}`.
     */
    renderLazyPlaceholder?: (index: number) => ReactNode;
}
/**
 * Контейнер свайпаемых страниц вкладок (`Tabs.TabView`).
 * Использует горизонтальный `ScrollView` с `pagingEnabled`, поэтому безопасно работает
 * даже при вложении одного `TabView` внутрь другого (без конфликта `VirtualizedList`).
 */
declare function TabViewBase({ value, onChange, children, swipeEnabled, style, lazy, lazyPreloadDistance, unmountInactive, renderLazyPlaceholder, }: TabViewProps): React.JSX.Element;
declare const TabView: React.NamedExoticComponent<TabViewProps> & {
    readonly type: typeof TabViewBase;
} & {
    Item: React.MemoExoticComponent<({ tabViewContainer, style, scrollable, contentContainerStyle, showsVerticalScrollIndicator, children, testID, }: import("./TabViewItem").TabViewItemProps) => React.JSX.Element>;
};
export default TabView;
