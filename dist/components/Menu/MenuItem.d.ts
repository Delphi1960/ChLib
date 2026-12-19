import React from "react";
import { StyleProp, TextStyle, ViewStyle } from "react-native";
import { IconFamilyType } from "../Icon";
/**
 * Внутренний контекст для автоматического закрытия меню при выборе пункта `Menu.Item`.
 */
export interface MenuContextType {
    onDismiss: () => void;
}
export declare const MenuContext: React.Context<MenuContextType>;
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
declare function MenuItem({ title, onPress, left, leadingIcon, leadingIconFamily, leadingIconColor, leadingIconSize, right, trailingIcon, trailingIconFamily, trailingIconColor, trailingIconSize, selected, disabled, destructive, closeOnPress, showDivider, dividerThickness, dividerColor, style, titleStyle, testID, }: MenuItemProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof MenuItem>;
export default _default;
