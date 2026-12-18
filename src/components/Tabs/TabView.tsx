import React, {
  memo,
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
  LayoutChangeEvent,
  StyleProp,
  ViewStyle,
} from "react-native";
import TabViewItem from "./TabViewItem";
import { ScrollLockContext, ScrollLockContextValue } from "../ScrollLockContext";

/**
 * Пропсы компонента TabView.
 */
export interface TabViewProps {
  /**
   * Индекс активной вкладки (0, 1, 2...).
   */
  value: number;

  /**
   * Коллбек при переключении вкладки свайпом.
   */
  onChange?: (index: number) => void;

  /**
   * Вложенные страницы (`Tabs.TabView.Item`).
   */
  children: ReactNode;

  /**
   * Разрешить переключение вкладок свайпом.
   * @default true
   */
  swipeEnabled?: boolean;

  /**
   * Стили внешнего контейнера TabView.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Включает ленивый рендер страниц вкладок.
   * @default false
   */
  lazy?: boolean;

  /**
   * Сколько соседних страниц слева и справа от активной подгружать заранее (при `lazy={true}`).
   * @default 1
   */
  lazyPreloadDistance?: number;

  /**
   * Размонтировать ли страницы, вышедшие за пределы окна `lazyPreloadDistance` (при `lazy={true}`).
   * При `false` уже загруженные страницы остаются в памяти.
   * @default false
   */
  unmountInactive?: boolean;

  /**
   * Опциональная заглушка для ещё не загруженных (или размонтированных) страниц при `lazy={true}`.
   */
  renderLazyPlaceholder?: (index: number) => ReactNode;
}

/**
 * Контейнер свайпаемых страниц вкладок (`Tabs.TabView`).
 * Использует горизонтальный `ScrollView` с `pagingEnabled`, поэтому безопасно работает
 * даже при вложении одного `TabView` внутрь другого (без конфликта `VirtualizedList`).
 */
function TabViewBase({
  value,
  onChange,
  children,
  swipeEnabled = true,
  style,
  lazy = false,
  lazyPreloadDistance = 1,
  unmountInactive = false,
  renderLazyPlaceholder,
}: TabViewProps) {
  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const isFirstLayoutRef = useRef(true);
  const loadedIndicesRef = useRef<Set<number>>(new Set());

  // Счётчик блокировок свайпа от вложенных жестовых компонентов (ImageZoomViewer и т.п.)
  const [lockCount, setLockCount] = useState(0);
  const lock = useCallback(() => setLockCount((c) => c + 1), []);
  const unlock = useCallback(() => setLockCount((c) => Math.max(0, c - 1)), []);
  const scrollLockValue = useMemo<ScrollLockContextValue>(
    () => ({ locked: lockCount > 0, lock, unlock }),
    [lockCount, lock, unlock],
  );

  const content = React.Children.toArray(children);
  const preloadDistance = Math.max(0, lazyPreloadDistance);

  if (lazy && !unmountInactive) {
    const start = Math.max(0, value - preloadDistance);
    const end = Math.min(content.length - 1, value + preloadDistance);
    for (let i = start; i <= end; i++) {
      loadedIndicesRef.current.add(i);
    }
  }

  // Прокручиваем к нужной странице при изменении `value` или ширины контейнера
  useEffect(() => {
    if (
      scrollViewRef.current &&
      containerWidth > 0 &&
      value >= 0 &&
      value < content.length
    ) {
      const animated = !isFirstLayoutRef.current;
      isFirstLayoutRef.current = false;

      scrollViewRef.current.scrollTo({
        x: value * containerWidth,
        y: 0,
        animated,
      });
    }
  }, [value, containerWidth, content.length]);

  // Вычисляем индекс страницы после завершения свайпа
  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (!onChange || containerWidth === 0) return;

    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const newIndex = Math.round(contentOffsetX / containerWidth);

    if (newIndex >= 0 && newIndex < content.length && newIndex !== value) {
      onChange(newIndex);
    }
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const nextWidth = e.nativeEvent.layout.width;
    if (nextWidth > 0 && nextWidth !== containerWidth) {
      setContainerWidth(nextWidth);
    }
  };

  return (
    <ScrollLockContext.Provider value={scrollLockValue}>
    <View style={[styles.container, style]} onLayout={onLayout}>
      {containerWidth > 0 ? (
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          scrollEnabled={swipeEnabled && lockCount === 0}
          nestedScrollEnabled
          showsHorizontalScrollIndicator={false}
          bounces={false}
          style={styles.list}
          contentContainerStyle={styles.listContent}
          onMomentumScrollEnd={onMomentumScrollEnd}
        >
          {content.map((item, index) => {
            const shouldRender =
              !lazy ||
              Math.abs(index - value) <= preloadDistance ||
              (!unmountInactive && loadedIndicesRef.current.has(index));

            return (
              <View
                key={index}
                style={[styles.page, { width: containerWidth }]}
              >
                {shouldRender
                  ? item
                  : renderLazyPlaceholder
                    ? renderLazyPlaceholder(index)
                    : null}
              </View>
            );
          })}
        </ScrollView>
      ) : null}
    </View>
    </ScrollLockContext.Provider>
  );
}

const TabView = Object.assign(memo(TabViewBase), {
  Item: TabViewItem,
});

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
  page: {
    flex: 1,
  },
});

export default TabView;
