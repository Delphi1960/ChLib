// TabView.Item.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
export default function TabViewItem({ tabViewContainer, children, }) {
    return (React.createElement(View, { style: [styles.tabViewContainer, tabViewContainer] }, children));
}
const styles = StyleSheet.create({
    tabViewContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
    },
});
