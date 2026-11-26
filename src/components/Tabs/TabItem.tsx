// ChTabItem.tsx
import React, { ReactNode } from "react";
import { View, Pressable, Text, StyleSheet, ViewStyle, TextStyle, LayoutChangeEvent } from "react-native";
import { useTheme } from "../../theme/chlibTheme";

export interface ChTabItemProps {
  /** Текст вкладки */
  title: string;
  /** Активная ли вкладка */
  isActive?: boolean;
  /** Обработка нажатия */
  onPress?: () => void;
  /** Коллбек измерения размеров/позиции вкладки (используется Tab для автопрокрутки) */
  onLayout?: (event: LayoutChangeEvent) => void;
  /** Стиль контейнера */
  itemStyle?: ViewStyle;
  activeItemStyle?: ViewStyle;
  /** Стиль текста */
  itemTextStyle?: TextStyle;
  activeItemTextStyle?: TextStyle;
  children?: ReactNode;
}

export default function ChTabItem({
  title,
  isActive = false,
  onPress,
  onLayout,
  itemStyle,
  activeItemStyle,
  itemTextStyle,
  activeItemTextStyle,
  children,
}: ChTabItemProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      borderBottomWidth: 2,
      borderColor: "transparent",
    },
    itemContainer: { flexDirection: "row", alignItems: "center" },
    activeItemStyle: {
      backgroundColor: theme.colors.tab.activeItemBackground,
      borderColor: theme.colors.tab.activeItemText,
    },
    marginBottom: { marginBottom: 0 },
    itemTextStyle: {
      fontSize: 16,
      color: theme.colors.tab.itemText,
    },
    activeItemTextStyle: {
      color: theme.colors.tab.activeItemText,
      fontWeight: "bold",
    },
  });

  return (
    <Pressable
      onPress={onPress}
      onLayout={onLayout}
      style={[
        styles.container,
        itemStyle, // Поменял местами
        isActive ? [styles.activeItemStyle, activeItemStyle] : null, // Поменял местами
      ]}
    >
      <View style={styles.itemContainer}>
        {children && <View style={styles.marginBottom}>{children}</View>}
        <Text
          style={[
            styles.itemTextStyle,
            itemTextStyle, // Поменял местами
            isActive ? [styles.activeItemTextStyle, activeItemTextStyle] : null, // Поменял местами
          ]}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
}
