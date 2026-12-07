import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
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
declare function BottomMenuItem({ title, description, iconName, iconFamily, iconSize, iconColor, left, right, selected, destructive, disabled, divider, closeOnPress, onPress, style, titleStyle, descriptionStyle, testID, }: BottomMenuItemProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof BottomMenuItem>;
export default _default;
