import { jsx as _jsx } from "react/jsx-runtime";
import { View, ScrollView, StyleSheet, } from 'react-native';
export default function TabViewItem({ tabViewContainer, scrollable = false, contentContainerStyle, showsVerticalScrollIndicator = true, children, }) {
    if (scrollable) {
        return (_jsx(ScrollView, { style: [styles.tabViewContainer, tabViewContainer], contentContainerStyle: [styles.scrollContent, contentContainerStyle], nestedScrollEnabled: true, showsVerticalScrollIndicator: showsVerticalScrollIndicator, children: children }));
    }
    return (_jsx(View, { style: [styles.tabViewContainer, tabViewContainer], children: children }));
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
