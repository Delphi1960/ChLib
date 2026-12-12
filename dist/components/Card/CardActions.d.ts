import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
/**
 * Выравнивание кнопок действий в `Card.Actions`.
 */
export type CardActionsAlign = 'left' | 'right' | 'center' | 'between';
/**
 * Пропсы панели действий `Card.Actions`.
 */
export interface CardActionsProps {
    /** Кнопки или другие элементы действий. */
    children?: React.ReactNode;
    /** Горизонтальное выравнивание элементов. @default 'right' */
    align?: CardActionsAlign;
    /** Расстояние между кнопками. @default 8 */
    gap?: number;
    /** Показывать тонкий разделитель над панелью действий. @default false */
    divider?: boolean;
    /** Дополнительные стили контейнера. */
    style?: StyleProp<ViewStyle>;
}
/**
 * Панель действий внизу карточки (`Card.Actions`).
 */
declare function CardActions({ children, align, gap, divider, style, }: CardActionsProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CardActions>;
export default _default;
