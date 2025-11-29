import { jsx as _jsx } from "react/jsx-runtime";
// TabView.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import TabViewItem from './TabViewItem';
export default function TabView({ value, children }) {
    // Проверяем, что children является массивом
    const content = React.Children.toArray(children);
    return _jsx(View, { style: styles.container, children: content[value] });
}
// Прикрепляем сабкомпонент
TabView.Item = TabViewItem;
const styles = StyleSheet.create({
    container: {
        flex: 1, // Растягиваем на всю доступную высоту
    },
});
