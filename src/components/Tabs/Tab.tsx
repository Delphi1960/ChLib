import React, { memo, ReactNode, useCallback, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  StyleProp,
  ViewStyle,
  LayoutChangeEvent,
} from "react-native";
import TabItem, { ChTabItemProps } from "./TabItem";
import { useTheme } from "../../theme/chlibTheme";

/**
 * Пропсы панели вкладок (`Tabs.Tab`).
 */
export interface ChTabProps {
  /**
   * Индекс активной вкладки (0, 1, 2...).
   */
  value: number;

  /**
   * Коллбек при выборе другой вкладки.
   */
  onChange: (index: number) => void;

  /**
   * Вложенные элементы `Tabs.Tab.Item`.
   */
  children: ReactNode;

  /**
   * Стили контейнера панели вкладок (алиас: `style`).
   */
  styleTabContainer?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера панели вкладок (стандартный проп React Native).
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Включает горизонтальную прокрутку вкладок с автоцентрированием активной вкладки.
   * @default false
   */
  scrollable?: boolean;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Панель заголовков вкладок (`Tabs.Tab`).
 * В режиме `scrollable={true}` автоматически прокручивает активную вкладку в видимую область
 * и всегда занимает 100% ширины экрана даже при коротких заголовках.
 */
function TabBase({
  value,
  onChange,
  children,
  styleTabContainer,
  style,
  scrollable = false,
  testID,
}: ChTabProps) {
  const { theme } = useTheme();

  const scrollViewRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  // Ширина видимой области ScrollView
  const containerWidthRef = useRef(0);
  // Общая ширина содержимого ScrollView
  const contentWidthRef = useRef(0);
  // Позиция (x) и ширина (width) каждой вкладки по её индексу
  const tabLayoutsRef = useRef<Record<number, { x: number; width: number }>>({});

  /**
   * Плавно прокручивает ScrollView так, чтобы активная вкладка
   * оказалась в видимой области (по возможности по центру).
   */
  const scrollToActiveTab = useCallback(
    (tabIndex: number, animated = true) => {
      if (!scrollable || !scrollViewRef.current) return;

      const layout = tabLayoutsRef.current[tabIndex];
      const containerWidth = containerWidthRef.current;

      if (!layout || containerWidth <= 0) return;

      const targetX = layout.x + layout.width / 2 - containerWidth / 2;
      const contentWidth = contentWidthRef.current;
      const maxScrollX =
        contentWidth > 0 ? Math.max(0, contentWidth - containerWidth) : targetX;
      const clampedX = Math.max(0, Math.min(targetX, maxScrollX));

      scrollViewRef.current.scrollTo({ x: clampedX, animated });
    },
    [scrollable]
  );

  // Автопрокрутка при изменении активного индекса (например, при свайпе TabView)
  useEffect(() => {
    scrollToActiveTab(value, true);
  }, [value, scrollToActiveTab]);

  const handleScrollViewLayout = (e: LayoutChangeEvent) => {
    containerWidthRef.current = e.nativeEvent.layout.width;
    scrollToActiveTab(value, false);
  };

  const handleContentSizeChange = (contentWidth: number) => {
    contentWidthRef.current = contentWidth;
    scrollToActiveTab(value, false);
  };

  const tabs = React.Children.map(children, (child, index) => {
    if (!React.isValidElement<ChTabItemProps>(child)) return child;

    return React.cloneElement(child, {
      isActive: value === index,
      onPress: () => {
        if (child.props.disabled) return;
        onChange(index);
      },
      onLayout: (e: LayoutChangeEvent) => {
        const { x, width } = e.nativeEvent.layout;
        tabLayoutsRef.current[index] = { x, width };
        child.props.onLayout?.(e);

        // Если активная вкладка только что измерилась — прокручиваем к ней
        if (index === value) {
          scrollToActiveTab(value, false);
        }
      },
    });
  });

  const bgStyle = { backgroundColor: theme.colors.tab.background };

  if (scrollable) {
    return (
      <ScrollView
        testID={testID}
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityRole="tablist"
        style={[styles.scroll, bgStyle]}
        contentContainerStyle={[
          styles.scrollContainer,
          bgStyle,
          styleTabContainer,
          style,
        ]}
        onLayout={handleScrollViewLayout}
        onContentSizeChange={handleContentSizeChange}
      >
        {tabs}
      </ScrollView>
    );
  }

  return (
    <View
      testID={testID}
      accessibilityRole="tablist"
      style={[styles.container, bgStyle, styleTabContainer, style]}
    >
      {tabs}
    </View>
  );
}

const Tab = Object.assign(memo(TabBase), {
  Item: TabItem,
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    width: "100%",
  },
  scroll: {
    flexGrow: 0,
    width: "100%",
  },
  scrollContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexGrow: 1,
    minWidth: "100%",
    paddingHorizontal: 8,
  },
});

export default Tab;
