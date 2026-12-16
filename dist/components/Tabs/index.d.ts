import TabsRoot from './Tabs';
/**
 * Составной компонент вкладок:
 * - `<Tabs>` — корневая обёртка
 * - `<Tabs.Tab>` / `<Tabs.Tab.Item>` — панель заголовков вкладок
 * - `<Tabs.TabView>` / `<Tabs.TabView.Item>` — свайпаемые страницы контента
 */
declare const Tabs: typeof TabsRoot & {
    Tab: import("react").NamedExoticComponent<import("./Tab").ChTabProps> & {
        readonly type: ({ value, onChange, children, styleTabContainer, style, scrollable, testID, }: import("./Tab").ChTabProps) => import("react").JSX.Element;
    } & {
        Item: import("react").MemoExoticComponent<({ title, isActive, disabled, onPress, onLayout, iconPosition, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, testID, }: import("./TabItem").ChTabItemProps) => import("react").JSX.Element>;
    } & {
        Item: import("react").MemoExoticComponent<({ title, isActive, disabled, onPress, onLayout, iconPosition, itemStyle, activeItemStyle, itemTextStyle, activeItemTextStyle, children, testID, }: import("./TabItem").ChTabItemProps) => import("react").JSX.Element>;
    };
    TabView: import("react").NamedExoticComponent<import("./TabView").TabViewProps> & {
        readonly type: ({ value, onChange, children, swipeEnabled, style, lazy, lazyPreloadDistance, unmountInactive, renderLazyPlaceholder, }: import("./TabView").TabViewProps) => import("react").JSX.Element;
    } & {
        Item: import("react").MemoExoticComponent<({ tabViewContainer, style, scrollable, contentContainerStyle, showsVerticalScrollIndicator, children, testID, }: import("./TabViewItem").TabViewItemProps) => import("react").JSX.Element>;
    } & {
        Item: import("react").MemoExoticComponent<({ tabViewContainer, style, scrollable, contentContainerStyle, showsVerticalScrollIndicator, children, testID, }: import("./TabViewItem").TabViewItemProps) => import("react").JSX.Element>;
    };
};
export type { TabsProps } from './Tabs';
export type { ChTabProps } from './Tab';
export type { ChTabItemProps } from './TabItem';
export type { TabViewProps } from './TabView';
export type { TabViewItemProps } from './TabViewItem';
export default Tabs;
