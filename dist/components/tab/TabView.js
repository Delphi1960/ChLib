// TabView.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import TabViewItem from './TabViewItem';
export default function TabView({ value, children }) {
    // Проверяем, что children является массивом
    const content = React.Children.toArray(children);
    return <View style={styles.container}>{content[value]}</View>;
}
// Прикрепляем сабкомпонент
TabView.Item = TabViewItem;
const styles = StyleSheet.create({
    container: {
        flex: 1, // Растягиваем на всю доступную высоту
    },
});
