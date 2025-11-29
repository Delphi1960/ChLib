// TabView.Item.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
export default function TabViewItem({ tabViewContainer, children, }) {
    return (<View style={[styles.tabViewContainer, tabViewContainer]}>{children}</View>);
}
const styles = StyleSheet.create({
    tabViewContainer: {
        flex: 1,
        width: '100%',
        backgroundColor: 'transparent',
    },
});
