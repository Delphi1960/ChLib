import React, { memo, ReactNode } from 'react';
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
import Divider from '../Divider';
import { useTheme } from '../../theme/chlibTheme';

/**
 * Пропсы компонента элемента списка ListItem.
 */
export interface ListItemProps {
  /**
   * Заголовок элемента списка (строка или кастомный ReactNode).
   */
  title?: ReactNode;

  /**
   * Стили текста заголовка (применяются, если `title` передан строкой).
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Максимальное количество строк заголовка (обрезка с `...`).
   */
  titleNumberOfLines?: number;

  /**
   * Подзаголовок / описание (строка или кастомный ReactNode).
   */
  description?: ReactNode;

  /**
   * Стили текста описания (применяются, если `description` передан строкой).
   */
  descriptionStyle?: StyleProp<TextStyle>;

  /**
   * Максимальное количество строк описания (обрезка с `...`).
   */
  descriptionNumberOfLines?: number;

  /**
   * Имя векторной иконки слева.
   */
  leftIcon?: string;

  /**
   * Размер векторной иконки слева в пикселях.
   * @default 24
   */
  leftIconSize?: number;

  /**
   * Цвет векторной иконки слева (по умолчанию `theme.colors.icon`).
   */
  leftIconColor?: string;

  /**
   * Дополнительные стили векторной иконки слева.
   */
  leftIconStyle?: StyleProp<TextStyle>;

  /**
   * Кастомный элемент слева (компонент, картинка, аватарка).
   * Имеет приоритет над `leftIcon`.
   */
  left?: ReactNode;

  /**
   * Имя векторной иконки справа (например, `'chevron-right'`).
   */
  rightIcon?: string;

  /**
   * Размер векторной иконки справа в пикселях.
   * @default 24
   */
  rightIconSize?: number;

  /**
   * Цвет векторной иконки справа (по умолчанию `theme.colors.icon`).
   */
  rightIconColor?: string;

  /**
   * Дополнительные стили векторной иконки справа.
   */
  rightIconStyle?: StyleProp<TextStyle>;

  /**
   * Кастомный элемент справа (бейдж, переключатель `Switch`, кнопка).
   * Имеет приоритет над `rightIcon`.
   */
  right?: ReactNode;

  /**
   * Коллбек при нажатии на элемент списка.
   * Если передан, элемент становится кликабельным (`Pressable`).
   */
  onPress?: () => void;

  /**
   * Коллбек при долгом нажатии на элемент списка.
   */
  onLongPress?: () => void;

  /**
   * Отключает взаимодействие с элементом и визуально приглушает его.
   * @default false
   */
  disabled?: boolean;

  /**
   * Показывать ли горизонтальный разделитель (`Divider`) под элементом.
   * @default false
   */
  showDivider?: boolean;

  /**
   * Цвет нижнего разделителя (при `showDivider={true}`).
   */
  dividerColor?: string;

  /**
   * Толщина нижнего разделителя в пикселях.
   * @default 1
   */
  dividerHeight?: number;

  /**
   * Вертикальные внутренние отступы строки в пикселях.
   * Перекрывается, если `paddingVertical` явно задан в `style`.
   * @default 8
   */
  paddingVertical?: number;

  /**
   * Стили контейнера строки элемента.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили контейнера заголовка и описания.
   */
  contentStyle?: StyleProp<ViewStyle>;

  /**
   * Описание для скринридеров (TalkBack / VoiceOver).
   */
  accessibilityLabel?: string;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Компонент строки списка (`List.Item`).
 * Поддерживает иконки и кастомные слоты слева/справа, описание, нажатия,
 * состояние `disabled`, встроенный `Divider` и автоматическую адаптацию к теме.
 */
function ListItem({
  title,
  titleStyle,
  titleNumberOfLines,
  description,
  descriptionStyle,
  descriptionNumberOfLines,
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
  onLongPress,
  disabled = false,
  showDivider = false,
  dividerColor,
  dividerHeight = 1,
  paddingVertical = 8,
  style,
  contentStyle,
  accessibilityLabel,
  testID,
}: ListItemProps) {
  const { theme } = useTheme();
  const isInteractive = Boolean(onPress || onLongPress);

  // Рендер левой части: кастомный слот `left` или векторная иконка `leftIcon`
  const renderLeft = () => {
    if (left) return <View style={styles.leftContainer}>{left}</View>;
    if (leftIcon) {
      return (
        <View style={styles.leftContainer}>
          <Icon
            name={leftIcon}
            size={leftIconSize}
            color={leftIconColor ?? theme.colors.list.icon}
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
            color={rightIconColor ?? theme.colors.list.icon}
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
      return (
        <Text
          numberOfLines={titleNumberOfLines}
          style={[styles.title, { color: theme.colors.list.title }, titleStyle]}
        >
          {title}
        </Text>
      );
    }
    return title;
  };

  // Рендер описания
  const renderDescription = () => {
    if (!description) return null;
    if (typeof description === 'string') {
      return (
        <Text
          numberOfLines={descriptionNumberOfLines}
          style={[
            styles.description,
            { color: theme.colors.list.description },
            descriptionStyle,
          ]}
        >
          {description}
        </Text>
      );
    }
    return description;
  };

  // paddingVertical идёт ДО style, чтобы пользователь мог переопределить его через style
  const rowContent = (
    <View
      style={[
        styles.container,
        { paddingVertical },
        disabled && styles.disabled,
        style,
      ]}
    >
      {renderLeft()}
      <View style={[styles.content, contentStyle]}>
        {renderTitle()}
        {renderDescription()}
      </View>
      {renderRight()}
    </View>
  );

  return (
    <View testID={testID} style={styles.wrapper}>
      {isInteractive ? (
        <Pressable
          onPress={onPress}
          onLongPress={onLongPress}
          disabled={disabled}
          accessibilityRole="button"
          accessibilityLabel={
            accessibilityLabel ?? (typeof title === 'string' ? title : undefined)
          }
          accessibilityState={{ disabled }}
          style={({ pressed }) => [
            styles.pressable,
            !disabled && pressed && styles.pressed,
          ]}
        >
          {rowContent}
        </Pressable>
      ) : (
        rowContent
      )}

      {showDivider ? (
        <Divider color={dividerColor} height={dividerHeight} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  pressable: {
    width: '100%',
  },
  pressed: {
    opacity: 0.7,
  },
  disabled: {
    opacity: 0.5,
  },
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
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
  },
  description: {
    fontSize: 13,
    marginTop: 2,
  },
});

export default memo(ListItem);
