import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
/**
 * Пропсы области содержимого `Card.Content`.
 */
export interface CardContentProps {
    /** Содержимое карточки. */
    children?: React.ReactNode;
    /** Вертикальный отступ между элементами внутри контента. @default 8 */
    gap?: number;
    /** Дополнительные стили контейнера. */
    style?: StyleProp<ViewStyle>;
}
/**
 * Основная область содержимого карточки (`Card.Content`).
 */
declare function CardContent({ children, gap, style }: CardContentProps): React.JSX.Element;
declare const _default: React.MemoExoticComponent<typeof CardContent>;
export default _default;
