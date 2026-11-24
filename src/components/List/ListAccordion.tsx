import React, { ReactNode, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextStyle,
  ViewStyle,
  StyleProp,
} from 'react-native';
import Icon from '../Icon';

export interface ListAccordionProps {
  /**
   * Заголовок аккордеона.
   */
  title: string;

  /**
   * Стили текста заголовка.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Иконка (например, 'folder', 'account', 'file').
   */
  icon?: string;

  /**
   * Размер иконки.
   * @default 24
   */
  iconSize?: number;

  /**
   * Цвет иконки.
   */
  iconColor?: string;

  /**
   * Стили иконки.
   */
  iconStyle?: StyleProp<TextStyle>;

  /**
   * Расположение иконки: слева от текста или справа.
   * @default 'left'
   */
  iconPosition?: 'left' | 'right';

  /**
   * Показывать ли шеврон (стрелку раскрытия) справа в конце.
   * @default true
   */
  showChevron?: boolean;

  /**
   * Алиас для showChevron (для обратной совместимости).
   */
  showShewron?: boolean;

  /**
   * Иконка шеврона в закрытом состоянии.
   * @default 'chevron-down'
   */
  chevronIcon?: string;

  /**
   * Иконка шеврона в раскрытом состоянии.
   * @default 'chevron-up'
   */
  chevronIconExpanded?: string;

  /**
   * Цвет шеврона. По умолчанию совпадает с iconColor или #666.
   */
  chevronColor?: string;

  /**
   * Размер шеврона.
   * @default 24
   */
  chevronSize?: number;

  /**
   * Контролируемое состояние раскрытия.
   */
  expanded?: boolean;

  /**
   * Коллбек при нажатии на заголовок аккордеона.
   */
  onPress?: () => void;

  /**
   * Стили контейнера всего компонента.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили строки заголовка (кнопки).
   */
  headerStyle?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера дочерних элементов.
   */
  childrenContainerStyle?: StyleProp<ViewStyle>;

  /**
   * Дочерние элементы (например, List.Item).
   */
  children?: ReactNode;
}

export default function ListAccordion({
  title,
  titleStyle,
  icon,
  iconSize = 24,
  iconColor = '#333',
  iconStyle,
  iconPosition = 'left',
  showChevron,
  showShewron,
  chevronIcon = 'chevron-down',
  chevronIconExpanded = 'chevron-up',
  chevronColor,
  chevronSize = 24,
  expanded: expandedProp,
  onPress,
  style,
  headerStyle,
  childrenContainerStyle,
  children,
}: ListAccordionProps) {
  const [internalExpanded, setInternalExpanded] = useState(false);
  const isExpanded = expandedProp !== undefined ? expandedProp : internalExpanded;

  const handlePress = () => {
    onPress?.();
    if (expandedProp === undefined) {
      setInternalExpanded(!internalExpanded);
    }
  };

  // По умолчанию шеврон отображается, если явно не отключен
  const isChevronVisible = showChevron ?? showShewron ?? true;
  const currentChevronName = isExpanded ? chevronIconExpanded : chevronIcon;

  return (
    <View style={[styles.container, style]}>
      <Pressable onPress={handlePress} style={[styles.button, headerStyle]}>
        <View style={styles.headerRow}>
          {/* Левая часть: иконка слева + текст заголовка */}
          <View style={styles.leftContent}>
            {icon && iconPosition === 'left' && (
              <View style={styles.iconWrapper}>
                <Icon
                  name={icon}
                  size={iconSize}
                  color={iconColor}
                  style={iconStyle}
                />
              </View>
            )}
            <Text style={[styles.title, titleStyle]}>{title}</Text>
          </View>

          {/* Правая часть: иконка справа (если iconPosition="right") + шеврон в самом конце */}
          <View style={styles.rightContent}>
            {icon && iconPosition === 'right' && (
              <View style={styles.iconWrapper}>
                <Icon
                  name={icon}
                  size={iconSize}
                  color={iconColor}
                  style={iconStyle}
                />
              </View>
            )}
            {isChevronVisible && (
              <View style={styles.chevronWrapper}>
                <Icon
                  name={currentChevronName}
                  size={chevronSize}
                  color={chevronColor ?? iconColor}
                />
              </View>
            )}
          </View>
        </View>
      </Pressable>

      {isExpanded && (
        <View style={[styles.childrenContainer, childrenContainerStyle]}>
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  button: {
    width: '100%',
  },
  headerRow: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  leftContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 10,
  },
  rightContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  iconWrapper: {
    marginRight: 10,
  },
  chevronWrapper: {
    marginLeft: 6,
  },
  title: {
    fontSize: 16,
    color: '#212121',
  },
  childrenContainer: {
    width: '100%',
    paddingLeft: 16,
  },
});
