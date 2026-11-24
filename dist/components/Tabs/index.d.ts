import TabsRoot from './Tabs';
import TabRoot from './Tab';
import TabItem from './TabItem';
import TabViewRoot from './TabView';
import TabViewItem from './TabViewItem';
declare const Tabs: typeof TabsRoot & {
    Tab: typeof TabRoot & {
        Item: typeof TabItem;
    };
    TabView: typeof TabViewRoot & {
        Item: typeof TabViewItem;
    };
};
export default Tabs;
