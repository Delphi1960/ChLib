import TabsRoot from './Tabs';
import TabRoot from './Tab';
import TabItem from './TabItem';
import TabViewRoot from './TabView';
import TabViewItem from './TabViewItem';

/**
 * Составной компонент вкладок:
 * - `<Tabs>` — корневая обёртка
 * - `<Tabs.Tab>` / `<Tabs.Tab.Item>` — панель заголовков вкладок
 * - `<Tabs.TabView>` / `<Tabs.TabView.Item>` — свайпаемые страницы контента
 */
const Tabs = Object.assign(TabsRoot, {
  Tab: Object.assign(TabRoot, {
    Item: TabItem,
  }),
  TabView: Object.assign(TabViewRoot, {
    Item: TabViewItem,
  }),
});

export type { TabsProps } from './Tabs';
export type { ChTabProps } from './Tab';
export type { ChTabItemProps } from './TabItem';
export type { TabViewProps } from './TabView';
export type { TabViewItemProps } from './TabViewItem';

export default Tabs;
