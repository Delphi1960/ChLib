import TabsRoot from './Tabs';
import TabRoot from './Tab';
import TabItem from './TabItem';
import TabViewRoot from './TabView';
import TabViewItem from './TabViewItem';

const Tabs = Object.assign(TabsRoot, {
    Tab: Object.assign(TabRoot, {
        Item: TabItem,
    }),

    TabView: Object.assign(TabViewRoot, {
        Item: TabViewItem,
    }),
});

export default Tabs;