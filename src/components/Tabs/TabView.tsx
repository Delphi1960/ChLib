import React, { ReactElement, useRef, useEffect, useState } from "react";
import { View, StyleSheet, FlatList, NativeSyntheticEvent, NativeScrollEvent, LayoutChangeEvent } from "react-native";
import TabViewItem from "./TabViewItem";

export interface TabViewProps {
  /** Индекс активного таба */
  value: number;
  /** Функция обратного вызова при свайпе (ЭТОЙ ЧАСТИ СКОРЕЕ ВСЕГО НЕ ХВАТАЕТ) */
  onChange?: (index: number) => void;
  /** Вложенные элементы TabView.Item */
  children: ReactElement[] | ReactElement;
}

export default function TabView({ value, onChange, children }: TabViewProps) {
  const flatListRef = useRef<FlatList>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  // Преобразуем children в массив
  const content = React.Children.toArray(children);

  // 1. Если нажали на кнопку сверху - крутим список
  useEffect(() => {
    if (flatListRef.current && containerWidth > 0) {
      if (value >= 0 && value < content.length) {
        flatListRef.current.scrollToIndex({
          index: value,
          animated: true,
        });
      }
    }
  }, [value, containerWidth, content.length]);

  // 2. ВОТ ЗДЕСЬ МАГИЯ: Когда свайп закончился, мы вычисляем индекс и отправляем его наверх
  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!onChange || containerWidth === 0) return;

    const contentOffsetX = e.nativeEvent.contentOffset.x;
    // Вычисляем, какая это страница (0, 1, 2...)
    const newIndex = Math.round(contentOffsetX / containerWidth);

    // Если индекс отличается от текущего - обновляем состояние
    if (newIndex !== value) {
      onChange(newIndex);
    }
  };

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerWidth(e.nativeEvent.layout.width);
  };

  return (
    <View style={styles.container} onLayout={onLayout}>
      {containerWidth > 0 && (
        <FlatList
          ref={flatListRef}
          data={content}
          horizontal
          pagingEnabled // "Прилипание" к страницам
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          keyExtractor={(_, index) => index.toString()}
          // Привязываем событие окончания скролла
          onMomentumScrollEnd={onMomentumScrollEnd}
          renderItem={({ item }) => <View style={{ width: containerWidth, flex: 1 }}>{item}</View>}
          // Защита от багов скролла при рендере
          onScrollToIndexFailed={(info) => {
            const wait = new Promise((resolve) => setTimeout(resolve, 500));
            wait.then(() => {
              flatListRef.current?.scrollToIndex({ index: info.index, animated: true });
            });
          }}
        />
      )}
    </View>
  );
}

// Прикрепляем сабкомпонент
TabView.Item = TabViewItem;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
  },
  list: {
    flex: 1,
  },
  listContent: {
    flexGrow: 1,
  },
});
