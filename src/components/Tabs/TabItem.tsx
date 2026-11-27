import React, { memo, ReactNode } from "react";
import {
  View,
  Pressable,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
  TextStyle,
  LayoutChangeEvent,
} from "react-native";
import { useTheme } from "../../theme/chlibTheme";

/**
 * Пропсы отдельной вкладки (`Tabs.Tab.Item`).
 */
export interface ChTabItemProps {
  /**
   * Текст заголовка вкладки.
   */
  title: string;

  /**
   * Активна ли вкладка (устанавливается автоматически компонентом `Tabs.Tab`).
   * @default false
   */
  isActive?: boolean;

  /**
   * Отключает вкладку и блокирует переключение на неё.
   * @default false
   */
  disabled?: boolean;

  /**
   * Обработчик нажатия (устанавливается автоматически компонентом `Tabs.Tab`).
   */
  onPress?: () => void;

  /**
   * Коллбек измерения размеров и позиции вкладки (используется `Tabs.Tab` для автопрокрутки).
   */
  onLayout?: (event: LayoutChangeEvent) => void;

  /**
   * Расположение дочернего элемента (иконки) относительно текста.
   * @default 'left'
   */
  iconPosition?: "left" | "right" | "top";

  /**
   * Стили контейнера вкладки.
   */
  itemStyle?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера активной вкладки.
   */
  activeItemStyle?: StyleProp<ViewStyle>;

  /**
   * Стили текста вкладки.
   */
  itemTextStyle?: StyleProp<TextStyle>;

  /**
   * Стили текста активной вкладки.
   */
  activeItemTextStyle?: StyleProp<TextStyle>;

  /**
   * Дополнительный элемент (например, `<Icon />` или `<Badge />`).
   */
  children?: ReactNode;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Компонент одной вкладки внутри `Tabs.Tab`.
 */
function ChTabItem({
  title,
  isActive = false,
  disabled = false,
  onPress,
  onLayout,
  iconPosition = "left",
  itemStyle,
  activeItemStyle,
  itemTextStyle,
  activeItemTextStyle,
  children,
  testID,
}: ChTabItemProps) {
  const { theme } = useTheme();

  const isVertical = iconPosition === "top";
  const isRight = iconPosition === "right";

  return (
    <Pressable
      testID={testID}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      onLayout={onLayout}
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive, disabled }}
      style={({ pressed }) => [
        styles.container,
        itemStyle,
        isActive && {
          backgroundColor: theme.colors.tab.activeItemBackground,
          borderColor: theme.colors.tab.activeItemText,
        },
        isActive && activeItemStyle,
        disabled && styles.disabled,
        !disabled && pressed && styles.pressed,
      ]}
    >
      <View
        style={[
          styles.itemContainer,
          isVertical && styles.itemContainerVertical,
          isRight && styles.itemContainerReverse,
        ]}
      >
        {children ? <View>{children}</View> : null}
        <Text
          numberOfLines={1}
          style={[
            styles.itemText,
            { color: theme.colors.tab.itemText },
            itemTextStyle,
            isActive && styles.activeItemText,
            isActive && { color: theme.colors.tab.activeItemText },
            isActive && activeItemTextStyle,
          ]}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderColor: "transparent",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  itemContainerVertical: {
    flexDirection: "column",
    gap: 4,
  },
  itemContainerReverse: {
    flexDirection: "row-reverse",
  },
  itemText: {
    fontSize: 16,
  },
  activeItemText: {
    fontWeight: "bold",
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.45,
  },
});

export default memo(ChTabItem);
