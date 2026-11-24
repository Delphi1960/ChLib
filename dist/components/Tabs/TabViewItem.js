import { jsx as _jsx } from "react/jsx-runtime";
import { View, StyleSheet } from 'react-native';
export default function TabViewItem({ tabViewContainer, children, }) {
    return (_jsx(View, { style: [styles.tabViewContainer, tabViewContainer], children: children }));
}
const styles = StyleSheet.create({
    tabViewContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
    },
});
