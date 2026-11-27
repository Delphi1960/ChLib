import React, { ReactNode } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы страницы контента внутри TabView (`Tabs.TabView.Item`).
 */
export interface TabViewItemProps {
    /**
     * Стили контейнера страницы вкладки (алиас: `style`).
     */
    tabViewContainer?: StyleProp<ViewStyle>;
    /**
     * Стили контейнера страницы вкладки (стандартный проп React Native).
     */
    style?: StyleProp<ViewStyle>;
    /**
     * Включает вертикальную прокрутку содержимого вкладки через `ScrollView`.
     * @default false
     */
    scrollable?: boolean;
    /**
     * Стили `contentContainerStyle` для `ScrollView` (применяются при `scrollable={true}`).
     */
    contentContainerStyle?: StyleProp<ViewStyle>;
    /**
     * Показывать ли вертикальный индикатор прокрутки (при `scrollable={true}`).
     * @default true
     */
    showsVerticalScrollIndicator?: boolean;
    /**
     * Содержимое страницы вкладки.
     */
    children: ReactNode;
    /**
     * Идентификатор для автоматизированного тестирования.
     */
    testID?: string;
}
/**
 * Компонент одной страницы контента внутри `Tabs.TabView`.
 * Поддерживает опциональную вертикальную прокрутку (`scrollable={true}`) с `nestedScrollEnabled`.
 */
declare function TabViewItem({ tabViewContainer, style, scrollable, contentContainerStyle, showsVerticalScrollIndicator, children, testID, }: TabViewItemProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof TabViewItem>;
export default _default;
