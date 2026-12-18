import { jsx as _jsx } from "react/jsx-runtime";
import { memo, useContext } from 'react';
import { View, ScrollView, StyleSheet, } from 'react-native';
import { ScrollLockContext } from '../ScrollLockContext';
/**
 * Компонент одной страницы контента внутри `Tabs.TabView`.
 * Поддерживает опциональную вертикальную прокрутку (`scrollable={true}`) с `nestedScrollEnabled`.
 */
function TabViewItem({ tabViewContainer, style, scrollable = false, contentContainerStyle, showsVerticalScrollIndicator = true, children, testID, }) {
    const scrollLock = useContext(ScrollLockContext);
    if (scrollable) {
        return (_jsx(ScrollView, { testID: testID, style: [styles.tabViewContainer, tabViewContainer, style], contentContainerStyle: [styles.scrollContent, contentContainerStyle], nestedScrollEnabled: true, scrollEnabled: !scrollLock?.locked, showsVerticalScrollIndicator: showsVerticalScrollIndicator, children: children }));
    }
    return (_jsx(View, { testID: testID, style: [styles.tabViewContainer, tabViewContainer, style], children: children }));
}
const styles = StyleSheet.create({
    tabViewContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
    },
    scrollContent: {
        flexGrow: 1,
    },
});
export default memo(TabViewItem);
