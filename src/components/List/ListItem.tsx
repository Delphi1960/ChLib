import React, { ReactNode } from 'react';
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

/**
 * Пропсы компонента элемента списка ListItem.
 */
export interface ListItemProps {
  /**
   * Заголовок элемента списка (строка или ReactNode).
   */
  title: ReactNode;

  /**
   * Стили текста заголовка (если title - строка).
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Подзаголовок / описание (строка или ReactNode).
   */
  description?: ReactNode;

  /**
   * Стили текста описания (если description - строка).
   */
  descriptionStyle?: StyleProp<TextStyle>;

  /**
   * Имя векторной иконки слева.
   */
  leftIcon?: string;

  /**
   * Размер векторной иконки слева.
   * @default 24
   */
  leftIconSize?: number;

  /**
   * Цвет векторной иконки слева.
   */
  leftIconColor?: string;

  /**
   * Стили векторной иконки слева.
   */
  leftIconStyle?: StyleProp<TextStyle>;

  /**
   * Кастомный элемент слева (компонент, картинка, аватарка).
   * Имеет приоритет над `leftIcon`.
   */
  left?: ReactNode;

  /**
   * Имя векторной иконки справа.
   */
  rightIcon?: string;

  /**
   * Размер векторной иконки справа.
   * @default 24
   */
  rightIconSize?: number;

  /**
   * Цвет векторной иконки справа.
   */
  rightIconColor?: string;

  /**
   * Стили векторной иконки справа.
   */
  rightIconStyle?: StyleProp<TextStyle>;

  /**
   * Кастомный элемент справа (компонент, бейдж, переключатель Switch).
   * Имеет приоритет над `rightIcon`.
   */
  right?: ReactNode;

  /**
   * Коллбек при нажатии на элемент списка.
   * Если передан, элемент становится кликабельным (Pressable).
   */
  onPress?: () => void;

  /**
   * Стили контейнера элемента.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера заголовка и описания.
   */
  contentStyle?: StyleProp<ViewStyle>;

  paddingVertical?: number;
}

/**
 * Компонент строки списка (ListItem).
 * Поддерживает кастомные элементы слева и справа, описания и нажатия.
 */
export default function ListItem({
  title,
  titleStyle,
  description,
  descriptionStyle,
  leftIcon,
  leftIconSize = 24,
  leftIconColor,
  leftIconStyle,
  left,
  rightIcon,
  rightIconSize = 24,
  rightIconColor,
  rightIconStyle,
  right,
  onPress,
  style,
  contentStyle,
  paddingVertical = 5,
}: ListItemProps) {
  // Рендер левой части: кастомный слот `left` или векторная иконка `leftIcon`
  const renderLeft = () => {
    if (left) return <View style={styles.leftContainer}>{left}</View>;
    if (leftIcon) {
      return (
        <View style={styles.leftContainer}>
          <Icon
            name={leftIcon}
            size={leftIconSize}
            color={leftIconColor}
            style={leftIconStyle}
          />
        </View>
      );
    }
    return null;
  };

  // Рендер правой части: кастомный слот `right` или векторная иконка `rightIcon`
  const renderRight = () => {
    if (right) return <View style={styles.rightContainer}>{right}</View>;
    if (rightIcon) {
      return (
        <View style={styles.rightContainer}>
          <Icon
            name={rightIcon}
            size={rightIconSize}
            color={rightIconColor}
            style={rightIconStyle}
          />
        </View>
      );
    }
    return null;
  };

  // Рендер заголовка
  const renderTitle = () => {
    if (typeof title === 'string') {
      return <Text style={[styles.title, titleStyle]}>{title}</Text>;
    }
    return title;
  };

  // Рендер описания
  const renderDescription = () => {
    if (!description) return null;
    if (typeof description === 'string') {
      return (
        <Text style={[styles.description, descriptionStyle]}>
          {description}
        </Text>
      );
    }
    return description;
  };

  const content = (
    <View style={[styles.container, style, { paddingVertical }]}>
      {renderLeft()}
      <View style={[styles.content, contentStyle]}>
        {renderTitle()}
        {renderDescription()}
      </View>
      {renderRight()}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.pressable,
          pressed && styles.pressed,
        ]}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  pressable: {
    width: '100%',
  },
  pressed: {
    opacity: 0.7,
  },
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    // paddingVertical: 10,
    paddingHorizontal: 12,
  },
  leftContainer: {
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  rightContainer: {
    marginLeft: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 16,
    color: '#212121',
  },
  description: {
    fontSize: 13,
    color: '#757575',
    marginTop: 2,
  },
});
