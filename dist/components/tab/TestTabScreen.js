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
    return (<View style={styles.container}>
      <Text style={styles.header}>Статические вкладки</Text>
      <Tab value={activeTab} onChange={setActiveTab} scrollable={false}>
        <Tab.Item title="Первая" activeItemStyle={{ backgroundColor: 'yellow' }} itemTextStyle={{ fontSize: 18, color: 'navy' }}>
          <MaterialDesignIcons name={arIconName[0]} // динамическая иконка
     size={30} color="red"/>
        </Tab.Item>
        <Tab.Item title="Вторая"/>
        <Tab.Item title="Третья"/>
      </Tab>

      {/* <Text style={styles.headerScrollable}>Прокручиваемые вкладки</Text>
          value={activeScrollableTab} */}

      <TabView value={activeTab}>
        <TabView.Item>
          <View style={styles.tabContent}>
            <Text style={styles.textStyle}>Это содержимое первой вкладки!</Text>
          </View>
        </TabView.Item>
        <TabView.Item>
          <View style={styles.tabContent}>
            <Text>Это содержимое второй вкладки!</Text>
          </View>
        </TabView.Item>
        <TabView.Item>
          <View style={styles.tabContent}>
            <Text>Это содержимое третьей вкладки!</Text>
          </View>
        </TabView.Item>
      </TabView>
    </View>);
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
