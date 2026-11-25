import React, { ReactNode } from 'react';
import { TextStyle, ViewStyle, StyleProp } from 'react-native';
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
export default function ListItem({ title, titleStyle, description, descriptionStyle, leftIcon, leftIconSize, leftIconColor, leftIconStyle, left, rightIcon, rightIconSize, rightIconColor, rightIconStyle, right, onPress, style, contentStyle, paddingVertical, }: ListItemProps): React.JSX.Element;
