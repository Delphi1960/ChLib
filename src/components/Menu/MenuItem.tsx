import React, { createContext, memo, useContext } from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import Icon, { IconFamilyType } from "../Icon";
import Divider from "../Divider";
import { useTheme } from "../../theme/chlibTheme";

/**
 * Внутренний контекст для автоматического закрытия меню при выборе пункта `Menu.Item`.
 */
export interface MenuContextType {
  onDismiss: () => void;
}

export const MenuContext = createContext<MenuContextType | null>(null);

/**
 * Пропсы пункта выпадающего меню (`Menu.Item`).
 */
export interface MenuItemProps {
  /**
   * Текст пункта меню.
   */
  title: string;

  /**
   * Обработчик нажатия на пункт меню.
   */
  onPress?: () => void;

  /**
   * Кастомный элемент слева (например, `<Image />`).
   * Имеет приоритет над `leadingIcon`.
   */
  left?: React.ReactNode;

  /**
   * Имя иконки слева от текста.
   */
  leadingIcon?: string;

  /**
   * Семейство иконки слева.
   */
  leadingIconFamily?: IconFamilyType;

  /**
   * Цвет иконки слева.
   */
  leadingIconColor?: string;

  /**
   * Размер иконки слева в пикселях.
   * @default 20
   */
  leadingIconSize?: number;

  /**
   * Кастомный элемент справа (например, бейдж или свитч).
   * Имеет приоритет над `trailingIcon`.
   */
  right?: React.ReactNode;

  /**
   * Имя иконки справа от текста (например, `'check'` или `'chevron-right'`).
   */
  trailingIcon?: string;

  /**
   * Семейство иконки справа.
   */
  trailingIconFamily?: IconFamilyType;

  /**
   * Цвет иконки справа.
   */
  trailingIconColor?: string;

  /**
   * Размер иконки справа в пикселях.
   * @default 20
   */
  trailingIconSize?: number;

  /**
   * Отмечает пункт как выбранный: подсвечивает текст цветом `theme.colors.primary`
   * и показывает галочку `check` справа (если не заданы `right` и `trailingIcon`).
   * @default false
   */
  selected?: boolean;

  /**
   * Отключает пункт меню и блокирует нажатие.
   * @default false
   */
  disabled?: boolean;

  /**
   * Выделяет пункт цветом ошибки (удобно для опасных действий вроде «Удалить»).
   * @default false
   */
  destructive?: boolean;

  /**
   * Автоматически закрывать меню после нажатия на пункт.
   * @default true
   */
  closeOnPress?: boolean;

  /**
   * Показывать ли тонкий разделитель под пунктом меню.
   * @default false
   */
  showDivider?: boolean;

  /**
   * Толщина линии в пикселях (работает как для горизонтального, так и для вертикального режима).
   * @default StyleSheet.hairlineWidth
   */
  dividerThickness?: number;

  /**
 * Цвет линии разделителя.
 * По умолчанию берется `theme.colors.divider` из текущей темы.
 */
  dividerColor?: string;


  /**
   * Стили контейнера пункта меню.
   */
  style?: StyleProp<ViewStyle>;

  /**
   * Стили текста пункта меню.
   */
  titleStyle?: StyleProp<TextStyle>;

  /**
   * Идентификатор для автоматизированного тестирования.
   */
  testID?: string;
}

/**
 * Компонент одного пункта выпадающего меню (`Menu.Item`).
 */
function MenuItem({
  title,
  onPress,
  left,
  leadingIcon,
  leadingIconFamily,
  leadingIconColor,
  leadingIconSize = 20,
  right,
  trailingIcon,
  trailingIconFamily,
  trailingIconColor,
  trailingIconSize = 20,
  selected = false,
  disabled = false,
  destructive = false,
  closeOnPress = true,
  showDivider = false,
  dividerThickness = StyleSheet.hairlineWidth,
  dividerColor,
  style,
  titleStyle,
  testID,
}: MenuItemProps) {
  const { theme } = useTheme();
  const menuContext = useContext(MenuContext);

  const dangerColor = theme.colors.button.error;
  const textColor = disabled
    ? theme.colors.button.disabledTextColor
    : destructive
      ? dangerColor
      : selected
        ? theme.colors.primary
        : theme.colors.list.title;

  const defaultIconColor = disabled
    ? theme.colors.button.iconDisabledColor
    : destructive
      ? dangerColor
      : selected
        ? theme.colors.primary
        : theme.colors.list.icon;

  const resolvedTrailingIcon =
    trailingIcon ?? (selected && !right ? "check" : undefined);

  const handlePress = () => {
    if (disabled) return;
    onPress?.();
    if (closeOnPress) {
      menuContext?.onDismiss();
    }
  };

  return (
    <View style={styles.wrapper}>
      <Pressable
        testID={testID}
        onPress={handlePress}
        disabled={disabled}
        accessibilityRole="menuitem"
        accessibilityState={{ disabled, selected }}
        style={({ pressed }) => [
          styles.item,
          disabled && styles.disabled,
          !disabled && pressed && {
            backgroundColor: theme.colors.tab.activeItemBackground,
          },
          style,
        ]}
      >
        {left ? (
          <View style={styles.leadingIcon}>{left}</View>
        ) : leadingIcon ? (
          <View style={styles.leadingIcon}>
            <Icon
              name={leadingIcon}
              family={leadingIconFamily}
              size={leadingIconSize}
              color={leadingIconColor ?? defaultIconColor}
            />
          </View>
        ) : null}

        <Text
          numberOfLines={1}
          style={[
            styles.title,
            { color: textColor },
            selected && styles.selectedTitle,
            titleStyle,
          ]}
        >
          {title}
        </Text>

        {right ? (
          <View style={styles.trailingIcon}>{right}</View>
        ) : resolvedTrailingIcon ? (
          <View style={styles.trailingIcon}>
            <Icon
              name={resolvedTrailingIcon}
              family={trailingIconFamily}
              size={trailingIconSize}
              color={trailingIconColor ?? defaultIconColor}
            />
          </View>
        ) : null}
      </Pressable>

      {showDivider ? <Divider height={dividerThickness} width={'95%'} color={dividerColor} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 11,
    paddingHorizontal: 14,
    minHeight: 44,
  },
  disabled: {
    opacity: 0.5,
  },
  leadingIcon: {
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  trailingIcon: {
    marginLeft: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    flexGrow: 1,
    flexShrink: 1,
    fontSize: 15,
    fontWeight: "500",
  },
  selectedTitle: {
    fontWeight: "700",
  },
});

export default memo(MenuItem);
