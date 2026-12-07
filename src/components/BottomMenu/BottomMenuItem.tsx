import React, { memo } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import Icon from '../Icon';
import { useTheme } from '../../theme/chlibTheme';
import { useBottomMenuContext } from './BottomMenuContext';

/**
 * Пропсы пункта нижнего меню `BottomMenu.Item`.
 */
export interface BottomMenuItemProps {
  /** Основной текст пункта меню. */
  title: string;

  /** Дополнительное описание под заголовком. */
  description?: string;

  /** Имя векторной иконки слева. */
  iconName?: string;

  /** Семейство векторных иконок (например, `'MaterialCommunityIcons'`, `'FontAwesome'`). */
  iconFamily?: string;

  /** Размер иконки в пикселях. @default 22 */
  iconSize?: number;

  /** Цвет иконки (перекрывает цвет из темы). */
  iconColor?: string;

  /** Кастомный элемент слева (вместо `iconName`). */
  left?: React.ReactNode;

  /** Кастомный элемент справа (например, переключатель, бейдж или иконка). */
  right?: React.ReactNode;

  /** Подсвечивает пункт как выбранный и показывает галочку справа (если не задан `right`). */
  selected?: boolean;

  /** Выделяет пункт цветом опасного действия (удаление / выход). */
  destructive?: boolean;

  /** Отключает нажатие на пункт. @default false */
  disabled?: boolean;

  /** Показывать тонкий разделитель снизу пункта. @default false */
  divider?: boolean;

  /** Автоматически закрывать `BottomMenu` после нажатия. @default true */
  closeOnPress?: boolean;

  /** Обработчик нажатия. */
  onPress?: () => void;

  /** Дополнительные стили контейнера пункта. */
  style?: StyleProp<ViewStyle>;

  /** Дополнительные стили заголовка. */
  titleStyle?: StyleProp<TextStyle>;

  /** Дополнительные стили описания. */
  descriptionStyle?: StyleProp<TextStyle>;

  /** Идентификатор для автоматизированного тестирования. */
  testID?: string;
}

/**
 * Пункт выдвижного нижнего меню (`BottomMenu.Item`).
 */
function BottomMenuItem({
  title,
  description,
  iconName,
  iconFamily,
  iconSize = 22,
  iconColor,
  left,
  right,
  selected = false,
  destructive = false,
  disabled = false,
  divider = false,
  closeOnPress = true,
  onPress,
  style,
  titleStyle,
  descriptionStyle,
  testID,
}: BottomMenuItemProps) {
  const { theme } = useTheme();
  const { onClose } = useBottomMenuContext();

  const resolvedTitleColor = destructive
    ? theme.colors.bottomMenu.destructive
    : selected
      ? theme.colors.primary
      : theme.colors.bottomMenu.itemText;

  const resolvedIconColor =
    iconColor ??
    (destructive
      ? theme.colors.bottomMenu.destructive
      : selected
        ? theme.colors.primary
        : theme.colors.bottomMenu.itemIcon);

  const handlePress = () => {
    if (disabled) return;
    onPress?.();
    if (closeOnPress) {
      onClose?.();
    }
  };

  return (
    <Pressable
      testID={testID}
      disabled={disabled}
      onPress={handlePress}
      accessibilityRole="menuitem"
      accessibilityLabel={title}
      accessibilityState={{ disabled, selected }}
      style={({ pressed }) => [
        styles.item,
        selected && {
          backgroundColor: theme.colors.bottomBar.indicatorBackground,
        },
        divider && {
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: theme.colors.bottomMenu.border,
        },
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      {left !== undefined ? (
        <View style={styles.leftSlot}>{left}</View>
      ) : iconName ? (
        <View style={styles.leftSlot}>
          <Icon
            name={iconName}
            family={iconFamily}
            size={iconSize}
            color={resolvedIconColor}
          />
        </View>
      ) : null}

      <View style={styles.textColumn}>
        <Text
          numberOfLines={1}
          style={[
            styles.title,
            { color: resolvedTitleColor },
            selected && styles.titleSelected,
            titleStyle,
          ]}
        >
          {title}
        </Text>
        {description ? (
          <Text
            numberOfLines={2}
            style={[
              styles.description,
              { color: theme.colors.bottomMenu.itemDescription },
              descriptionStyle,
            ]}
          >
            {description}
          </Text>
        ) : null}
      </View>

      {right !== undefined ? (
        <View style={styles.rightSlot}>{right}</View>
      ) : selected ? (
        <View style={styles.rightSlot}>
          <Icon name="check" size={20} color={theme.colors.primary} />
        </View>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 13,
    minHeight: 48,
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    opacity: 0.68,
  },
  leftSlot: {
    marginRight: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textColumn: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
  },
  titleSelected: {
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    marginTop: 2,
  },
  rightSlot: {
    marginLeft: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(BottomMenuItem);
