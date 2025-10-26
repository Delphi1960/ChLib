// TestTabScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Tab from './Tab';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';
import TabView from './TabView';
export default function TestTabScreen() {
    const [activeTab, setActiveTab] = useState(0);
    const [activeScrollableTab, setActiveScrollableTab] = useState(0);
    const arIconName = ['album', 'book', 'book-refresh', 'book-dead'];
    return (React.createElement(View, { style: styles.container },
        React.createElement(Text, { style: styles.header }, "\u0421\u0442\u0430\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0432\u043A\u043B\u0430\u0434\u043A\u0438"),
        React.createElement(Tab, { value: activeTab, onChange: setActiveTab, scrollable: false },
            React.createElement(Tab.Item, { title: "\u041F\u0435\u0440\u0432\u0430\u044F", activeItemStyle: { backgroundColor: 'yellow' }, itemTextStyle: { fontSize: 18, color: 'navy' } },
                React.createElement(MaterialDesignIcons, { name: arIconName[0], size: 30, color: "red" })),
            React.createElement(Tab.Item, { title: "\u0412\u0442\u043E\u0440\u0430\u044F" }),
            React.createElement(Tab.Item, { title: "\u0422\u0440\u0435\u0442\u044C\u044F" })),
        React.createElement(TabView, { value: activeTab },
            React.createElement(TabView.Item, null,
                React.createElement(View, { style: styles.tabContent },
                    React.createElement(Text, { style: styles.textStyle }, "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u043F\u0435\u0440\u0432\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!"))),
            React.createElement(TabView.Item, null,
                React.createElement(View, { style: styles.tabContent },
                    React.createElement(Text, null, "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0432\u0442\u043E\u0440\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!"))),
            React.createElement(TabView.Item, null,
                React.createElement(View, { style: styles.tabContent },
                    React.createElement(Text, null, "\u042D\u0442\u043E \u0441\u043E\u0434\u0435\u0440\u0436\u0438\u043C\u043E\u0435 \u0442\u0440\u0435\u0442\u044C\u0435\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0438!"))))));
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 10,
        backgroundColor: '#fff',
        alignItems: 'center',
        width: '100%',
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 20,
    },
    headerScrollable: {
        fontSize: 20,
        fontWeight: 'bold',
        marginTop: 20, // Уменьшаем отступ сверху
        marginBottom: 5, // Задаём небольшой отступ снизу
    },
    tabContent: {
        flex: 1,
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
        backgroundColor: 'yellow',
    },
    textStyle: { fontSize: 30, fontWeight: 'bold', color: 'black' },
});
