import React, { createContext, memo, ReactNode, useContext, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewProps,
  StyleProp,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useTheme } from '../../theme/chlibTheme';

/**
 * Внутренний канал синхронизации для сгруппированных `List.Accordion` (`group={true}`)
 * внутри одного контейнера `<List>`.
 */
export interface AccordionGroupChannel {
  subscribe: (listener: (openedId: string) => void) => () => void;
  notifyOpen: (openedId: string) => void;
}

const ListAccordionGroupContext = createContext<AccordionGroupChannel | null>(
  null
);

/**
 * Хук для получения канала группы аккордеонов ближайшего `<List>`.
 */
export const useListAccordionGroup = () =>
  useContext(ListAccordionGroupContext);

/**
 * Пропсы компонента-контейнера List.
 */
export interface ListProps extends ViewProps {
  /**
   * Опциональный заголовок секции списка (отображается над элементами).
   */
  title?: string;

  /**
   * Стили заголовка секции списка.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Добавляет тонкую рамку `theme.colors.divider` вокруг контейнера списка.
   * @default false
   */
  bordered?: boolean;

  /**
   * Дочерние элементы списка (`List.Item`, `List.Accordion`, `Divider` и т.д.).
   */
  children?: ReactNode;

  /**
   * Стили контейнера списка.
   */
  style?: StyleProp<ViewStyle>;
}

/**
 * Базовый компонент-контейнер списка.
 * Объединяет элементы (`List.Item`, `List.Accordion`) в единый визуальный блок
 * с автоматической поддержкой светлой/тёмной темы и изоляцией групп `List.Accordion`.
 */
function List({
  title,
  titleStyle,
  bordered = false,
  children,
  style,
  ...props
}: ListProps) {
  const { theme } = useTheme();

  // Лёгкий pub/sub канал без state — открытие аккордеона не вызывает лишних ререндеров <List>
  const groupChannel = useMemo<AccordionGroupChannel>(() => {
    const listeners = new Set<(openedId: string) => void>();
    return {
      subscribe: (listener) => {
        listeners.add(listener);
        return () => {
          listeners.delete(listener);
        };
      },
      notifyOpen: (openedId) => {
        listeners.forEach((listener) => listener(openedId));
      },
    };
  }, []);

  return (
    <ListAccordionGroupContext.Provider value={groupChannel}>
      <View
        style={[
          styles.container,
          { backgroundColor: theme.colors.list.background },
          bordered && {
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.list.border,
          },
          style,
        ]}
        {...props}
      >
        {title ? (
          <Text
            style={[
              styles.title,
              { color: theme.colors.list.sectionTitle },
              titleStyle,
            ]}
          >
            {title}
          </Text>
        ) : null}
        {children}
      </View>
    </ListAccordionGroupContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 12,
    overflow: 'hidden',
  },
  title: {
    fontSize: 13,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});

export default memo(List);
