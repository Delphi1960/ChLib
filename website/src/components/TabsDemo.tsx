import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Icon, Tabs, useTheme } from 'cherrylib-react-native';
import LivePreview from './LivePreview';

function BasicTabsContent() {
  const [index, setIndex] = useState(0);
  const { theme } = useTheme();
  const bodyColor = { color: theme.colors.text };

  return (
    <View style={styles.wrapper}>
      <Tabs>
        <Tabs.Tab value={index} onChange={setIndex}>
          <Tabs.Tab.Item title="Обзор">
            <Icon name="view-dashboard-outline" size={18} />
          </Tabs.Tab.Item>
          <Tabs.Tab.Item title="Отзывы">
            <Icon name="comment-text-outline" size={18} />
          </Tabs.Tab.Item>
          <Tabs.Tab.Item title="Детали">
            <Icon name="information-outline" size={18} />
          </Tabs.Tab.Item>
        </Tabs.Tab>
        <View style={styles.panel}>
          {index === 0 && <Text style={bodyColor}>Содержимое вкладки «Обзор».</Text>}
          {index === 1 && <Text style={bodyColor}>Здесь отображаются отзывы пользователей.</Text>}
          {index === 2 && <Text style={bodyColor}>Технические характеристики и детали.</Text>}
        </View>
      </Tabs>
    </View>
  );
}

export function BasicTabsExample() {
  return (
    <LivePreview maxWidth={480} minHeight={140}>
      <BasicTabsContent />
    </LivePreview>
  );
}

function ScrollableTabsContent() {
  const [index, setIndex] = useState(0);
  const categories = ['Все', 'Кнопки', 'Ввод', 'Навигация', 'Списки', 'Диалоги', 'Графика'];

  return (
    <View style={styles.wrapper}>
      <Tabs.Tab value={index} onChange={setIndex} scrollable>
        {categories.map((cat) => (
          <Tabs.Tab.Item key={cat} title={cat} />
        ))}
      </Tabs.Tab>
    </View>
  );
}

export function ScrollableTabsExample() {
  return (
    <LivePreview maxWidth={480}>
      <ScrollableTabsContent />
    </LivePreview>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  panel: {
    padding: 16,
    alignItems: 'center',
  },
});
