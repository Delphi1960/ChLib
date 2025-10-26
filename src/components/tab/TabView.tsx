// TabView.tsx
import React, {ReactElement} from 'react';
import {View, StyleSheet} from 'react-native';
import TabViewItem from './TabViewItem';

export interface TabViewProps {
  /** Индекс активного таба */
  value: number;
  /** Вложенные элементы TabView.Item */
  children: ReactElement[] | ReactElement;
}

export default function TabView({value, children}: TabViewProps) {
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
