import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Icon, Tabs, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

export function BasicTabsExample() {
  const [index, setIndex] = useState(0);

  return (
    <LivePreview maxWidth={480} minHeight={140}>
      <View style={styles.wrapper}>
        <Tabs>
          <Tabs.Tab value={index} onChange={setIndex} scrollable={true}>
            <Tabs.Tab.Item
              title="Главная"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="home" family="material-community" size={20} color={index === 0 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Избранное"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="heart" family="material-community" size={20} color={index === 1 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Профиль"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="account" family="material-community" size={20} color={index === 2 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>

            <Tabs.Tab.Item
              title="Настройки"
              itemStyle={styles.tabItemGap}
              activeItemTextStyle={styles.activeText}
            >
              <Icon name="cog" family="material-community" size={20} color={index === 3 ? "#007AFF" : "#888"} />
            </Tabs.Tab.Item>
          </Tabs.Tab>

          {/* Свайпаемый контент (TabView) */}
          <Tabs.TabView value={index} onChange={setIndex}>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgBlue]}>
                <Text style={styles.pageText}>Главная страница 🏠</Text>
                <Text style={styles.pageSubtext}>
                  Свайпайте влево и вправо для переключения между вкладками.
                  Верхняя панель (Tab) синхронизируется с нижним экраном (TabView).
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgPink]}>
                <Text style={styles.pageText}>Экран Избранного ❤️</Text>
                <Text style={styles.pageSubtext}>
                  Здесь можно расположить список любимых элементов.
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgGreen]}>
                <Text style={styles.pageText}>Ваш Профиль 👤</Text>
                <Text style={styles.pageSubtext}>
                  Информация о пользователе и настройки аккаунта.
                </Text>
              </View>
            </Tabs.TabView.Item>

            <Tabs.TabView.Item>
              <View style={[styles.page, styles.bgOrange]}>
                <Text style={styles.pageText}>Настройки приложения ⚙️</Text>
                <Text style={styles.pageSubtext}>
                  Регулировка различных параметров.
                </Text>
              </View>
            </Tabs.TabView.Item>

          </Tabs.TabView>
        </Tabs>
      </View>
    </LivePreview>
  );
}

export function ScrollableTabsExample() {
  const [index, setIndex] = useState(0);
  const categories = ['Все', 'Кнопки', 'Ввод', 'Навигация', 'Списки', 'Диалоги', 'Графика'];

  return (
    <LivePreview maxWidth={480}>
      <View style={styles.wrapper}>
        <Tabs.Tab value={index} onChange={setIndex} scrollable>
          {categories.map((cat) => (
            <Tabs.Tab.Item key={cat} title={cat} />
          ))}
        </Tabs.Tab>
      </View>
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  tabItemGap: {
    marginRight: 10,
  },
  activeText: {
    color: '#007AFF', // Подкрашиваем текст при активности
  },
  page: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    height: '100%'
  },
  pageText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
    textAlign: 'center',
  },
  pageSubtext: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  bgBlue: {
    backgroundColor: '#E3F2FD',
  },
  bgPink: {
    backgroundColor: '#FCE4EC',
  },
  bgGreen: {
    backgroundColor: '#E8F5E9',
  },
  bgOrange: {
    backgroundColor: '#FFF3E0',
  }
});
