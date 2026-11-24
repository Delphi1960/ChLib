import React, { ReactElement } from "react";
import { View, StyleSheet, ScrollView, ViewStyle } from "react-native";
import TabItem, { ChTabItemProps } from "./TabItem";
import { useTheme } from "../../theme/chlibTheme";

export interface ChTabProps {
  /** Индекс активного таба */
  value: number;
  /** Обработка смены вкладки */
  onChange: (index: number) => void;
  /** Вложенные элементы ChTab.Item */
  children: ReactElement<ChTabItemProps> | ReactElement<ChTabItemProps>[];
  /** Стиль контейнера */
  styleTabContainer?: ViewStyle;
  /** Горизонтальная прокрутка */
  scrollable?: boolean;
}

export default function Tab({ value, onChange, children, styleTabContainer, scrollable = false }: ChTabProps) {
  const { theme } = useTheme();

  const styles = StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-around",
      width: "100%",
      backgroundColor: theme.colors.tab.background,
    },
    scroll: { flexGrow: 0 }, // ⬅️ Фикс отступа
    scrollContainer: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: 8,
      backgroundColor: theme.colors.tab.background,
    },
  });

  const tabs = React.Children.map(children, (child: any, index: number) =>
    React.cloneElement(child, {
      isActive: value === index,
      onPress: () => onChange(index),
    })
  );

  if (scrollable) {
    return (
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.scroll} // ⬅️ Фикс отступа
        contentContainerStyle={[styles.scrollContainer, styleTabContainer]}
      >
        {tabs}
      </ScrollView>
    );
  }

  return <View style={[styles.container, styleTabContainer]}>{tabs}</View>;
}

// Прикрепляем сабкомпонент
Tab.Item = TabItem;
