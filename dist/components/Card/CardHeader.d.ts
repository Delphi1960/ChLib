import React from 'react';
import { StyleProp, TextStyle, ViewStyle } from 'react-native';
/**
 * Пропсы шапки карточки `Card.Header`.
 */
export interface CardHeaderProps {
    /** Заголовок карточки (строка или кастомный элемент). */
    title: string | React.ReactNode;
    /** Подзаголовок под заголовком (строка или кастомный элемент). */
    subtitle?: string | React.ReactNode;
    /** Кастомный элемент слева (например, аватар или бейдж). Имеет приоритет над `iconName`. */
    left?: React.ReactNode;
    /** Кастомный элемент справа (например, кнопка меню, иконка или бейдж). */
    right?: React.ReactNode;
    /** Имя векторной иконки слева (если не передан `left`). */
    iconName?: string;
    /** Семейство векторных иконок. */
    iconFamily?: string;
    /** Размер иконки слева. @default 24 */
    iconSize?: number;
    /** Цвет иконки слева (по умолчанию `theme.colors.primary`). */
    iconColor?: string;
    /** Показывать тонкий разделитель под шапкой. @default false */
    divider?: boolean;
    /** Дополнительные стили контейнера шапки. */
    style?: StyleProp<ViewStyle>;
    /** Дополнительные стили заголовка. */
    titleStyle?: StyleProp<TextStyle>;
    /** Дополнительные стили подзаголовка. */
    subtitleStyle?: StyleProp<TextStyle>;
}
/**
 * Шапка карточки (`Card.Header`) с заголовком, подзаголовком и слотами `left`/`right`.
 */
declare function CardHeader({ title, subtitle, left, right, iconName, iconFamily, iconSize, iconColor, divider, style, titleStyle, subtitleStyle, }: CardHeaderProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CardHeader>;
export default _default;
